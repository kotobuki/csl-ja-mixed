import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { buildAll } from '../scripts/build.mjs';
import { engines, render } from './render.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const json = (path) => JSON.parse(read(path));

const items = json('test/fixtures/items.json');
const citations = json('test/fixtures/citations.json');
const allItems = [...items.readme, ...items.edge];
const allCitations = [...citations.readme, ...citations.edge];
const built = await buildAll();
const loaded = engines();
console.log(`引用エンジン: ${loaded.map((e) => e.name).join('、')}`);

test('公開用の .csl が生成結果と一致する', () => {
  for (const { file, xml } of built) {
    assert.equal(read(file), xml, `${file} が古い。npm run build を実行する`);
  }
});

test('公開済みのスタイルIDが変わっていない', () => {
  const ids = Object.fromEntries(built.map(({ file, xml }) => [file, xml.match(/<id>(.*?)<\/id>/)[1]]));
  assert.deepEqual(ids, json('test/published-ids.json'));
});

for (const { file, xml } of built) {
  const expectedPath = `test/expected/${file.replace(/\.csl$/, '.json')}`;

  test(`${file}: 期待する出力と一致する`, () => {
    if (process.env.UPDATE_EXPECTED) {
      const actual = render(loaded[0].CSL, xml, allItems, allCitations);
      writeFileSync(new URL(expectedPath, root), `${JSON.stringify(actual, null, 2)}\n`);
    }
    for (const { name, CSL } of loaded) {
      assert.deepEqual(render(CSL, xml, allItems, allCitations), json(expectedPath), name);
    }
  });

  test(`${file}: 姓と名の区切りが以前の書き方でも、同じ出力になる`, () => {
    // 「||」に統一する前（0.1系）の書き方。入力済みのデータを直さなくても使えるようにする。
    const old = allItems.map((item) => item.note ? {
      ...item,
      note: item.note
        .replace(/^name-kana: .*$/gm, (line) => line.replaceAll(' || ', item.language === 'jpn' ? '，' : ' '))
        .replace(/^name-(latin|apa): .*$/gm, (line) => line.replaceAll(' || ', ', ')),
    } : item);
    assert.notDeepEqual(old, allItems);
    for (const { name, CSL } of loaded) {
      assert.deepEqual(render(CSL, xml, old, allCitations), json(expectedPath), name);
    }
  });

  test(`${file}: 題名の引用符を、入力どおりに出力する`, () => {
    const title = '架空の“庭”と‘花’と「実」と『種』';
    const item = { id: '1', type: 'book', language: 'ja', title, author: [{ family: '青木', given: '花子' }], note: 'name-latin: Aoki' };
    for (const { name, CSL } of loaded) {
      for (const language of ['ja', 'jpn']) {
        assert.ok(render(CSL, xml, [{ ...item, language }]).bibliography[0].includes(title), name);
      }
    }
  });

  // APAは和文と欧文を分けず、アルファベット順に並べる（styles/apa/checks.mjs で検証）。
  if (file.startsWith('apa-')) continue;

  test(`${file}: 和文が五十音順に並ぶ`, () => {
    // 長音は直前の母音として扱う（ベイトソン → ベーコン）。カナの著者は言語を jpn とする。
    const names = [
      ['青木', 'あおき'], ['アルバ'], ['アルバート'], ['アルバト'], ['伊藤', 'いとう'], ['ウィルソン'], ['上野', 'うえの'], ['ヴェルナー'], ['江藤', 'えとう'],
      ['カーソン'], ['柄谷', 'からたに'], ['ガルシア'], ['後藤', 'ごとう'], ['小林', 'こばやし'],
      ['バーク'], ['パース'], ['バウマン'], ['原', 'はら'], ['原田', 'はらだ'], ['ベイトソン'], ['ベーコン'], ['渡辺', 'わたなべ'],
    ];
    const list = names.map(([family, reading], i) => ({
      id: String(i), type: 'book', language: 'ja', title: '題名', issued: { 'date-parts': [[2000]] },
      author: [{ family, given: '某' }],
      // 読みは name-kana と、従来の Annote のどちらでもよい。区切りも含め、混ざっていても正しく並ぶこと。
      ...(reading && { note: [`name-kana: ${reading} || ぼう`, `name-kana: ${reading} ぼう`, `Annote: ${reading} ぼう`][i % 3] }),
      ...(!reading && {
        language: 'jpn', author: [{ family, given: 'ボウ' }], note: `name-kana: ${family} || ボウ`,
      }),
      // 言語を ja にし、名の欄に「，某」と入れる方法（漢字の著者との共著で使う）が混ざってもよい。
      ...(['カーソン', 'ガルシア', 'バーク', 'ベイトソン'].includes(family) && {
        language: 'ja', author: [{ family, given: '，某' }], note: undefined,
      }),
    }));
    for (const { name, CSL } of loaded) {
      const { order } = render(CSL, xml, list.toReversed());
      assert.deepEqual(order.map((id) => names[id][0]), names.map(([family]) => family), name);
    }
  });
}

test('README の出力例が、実際の出力と一致する', () => {
  const outputs = new Set(
    built.flatMap(({ xml }) => {
      const { bibliography, citations: cites } = render(loaded[0].CSL, xml, items.readme, citations.readme);
      return [...bibliography, ...cites];
    }),
  );
  const readme = read('README.md');
  const quoted = readme.split('\n').filter((line) => /^> \S/.test(line)).map((line) => line.slice(2));
  const table = readme.split('#### 本文中の引用の出力例').slice(1).map((part) => part.split(/\n#+ /)[0]).join('\n');
  const inline = [...table.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  assert.ok(quoted.length && inline.length);
  for (const example of [...quoted, ...inline]) assert.ok(outputs.has(example), `出力と異なる例: ${example}`);
});

// スタイル固有の検証は styles/<名前>/checks.mjs に置く。
for (const name of readdirSync(new URL('styles/', root)).sort()) {
  const path = new URL(`styles/${name}/checks.mjs`, root);
  if (!existsSync(path)) continue;
  const { default: checks } = await import(path.href);
  for (const [title, run] of Object.entries(checks)) {
    test(`${name}: ${title}`, () => run({ built, engine: loaded[0].CSL, render }));
  }
}
