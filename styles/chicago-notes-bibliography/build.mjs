// Chicago 18 注・文献目録方式（和欧混在）の生成定義。
// upstream.csl（公式スタイル、無改変）に和文書式を加え、並び順の異なる2つのスタイルを返す。
import { readFileSync } from 'node:fs';
import { replaceOnce, replaceBlock } from '../../scripts/edit.mjs';
import { JA, REPO, addJaTerms, setInfo, sharedMacros } from '../shared/shared.mjs';

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');

// 出力が変わる変更をしたら更新する（UTC）。
const UPDATED = '2026-12-31T00:00:00+00:00';

const SUMMARY =
  'Zotero公式の Chicago 18th notes and bibliography に和文書式を加えた非公式の改変版。言語欄で和欧を切り替える（CSL-M の複数レイアウトを使用）。ページ範囲は省略せず、雑誌論文の Section 欄と Genre は出力しない。';

const LANG_GROUP = `  <!-- 和文（言語欄が ja か jpn）を先、欧文を後にまとめる -->
  <macro name="lang-group">
    <choose><if locale="${JA}"><text value="0"/></if><else><text value="1"/></else></choose>
  </macro>
`;

function common() {
  // ページ範囲は省略しない（スタイル全体で1つしか設定できず、和文の「716–32」を避けるため）。
  let xml = replaceOnce(
    read('upstream.csl'),
    'page-range-format="chicago-16" version="1.0"',
    'page-range-format="expanded" version="1.0" default-locale="en-US" default-locale-sort="ja"',
  );
  // 題名のある雑誌論文では、Section 欄と Genre を出力しない（著者年方式と同じ）。
  for (const name of ['description-serial-bib', 'description-serial-note']) {
    if (!xml.includes(`  <macro name="${name}">`)) continue;
    xml = replaceBlock(xml, `  <macro name="${name}">`, '  </macro>', (block) => {
      const body = block.split('\n').slice(1, -1).map((line) => `    ${line}`).join('\n');
      return `  <macro name="${name}">
    <choose>
      <!-- [変更] 題名のある雑誌論文では、取り込み時に入る「Research Articles」などの区分名（Section 欄・Genre）を出力しない -->
      <if match="all" type="article-journal" variable="title"/>
      <else>
${body}
      </else>
    </choose>
  </macro>`;
    });
  }
  return addJaTerms(xml, { and: 'and', 'et-al': 'ほか' });
}

function variant({ file, title, jaFirst }) {
  let xml = setInfo(common(), {
    from: 'chicago-notes-bibliography', id: `${REPO}/${file}`, file, title, summary: SUMMARY, updated: UPDATED,
  });

  const start = '  <!-- ==================== 和文書式（追加部分） ==================== -->\n';
  const end = '  <!-- ==================== 追加部分ここまで ==================== -->\n';
  let macros = replaceOnce(read('ja-macros.xml'), start, start + sharedMacros(
    'ja-title', 'ja-editor-role', 'ja-editor', 'ja-author', 'ja-series', 'ja-publisher', 'ja-locator', 'ja-sort',
  ));
  if (jaFirst) macros = replaceOnce(macros, end, LANG_GROUP + end);
  xml = replaceOnce(xml, '  <citation ', `${macros}  <citation `);

  xml = replaceBlock(xml, '  <citation ', '</citation>', (block) =>
    replaceOnce(block, '    <layout delimiter="; " suffix=".">', `    <layout delimiter="; " locale="${JA}" suffix="。">
      <choose>
        <if position="subsequent"><text macro="ja-note-short"/></if>
        <else><text macro="ja-note"/></else>
      </choose>
    </layout>
    <layout delimiter="; " suffix=".">`));

  xml = replaceBlock(xml, '  <bibliography ', '</bibliography>', (block) => {
    block = replaceOnce(
      block,
      '<layout suffix=".">',
      `<layout locale="${JA}"><text macro="ja-bib"/></layout>\n    <layout suffix=".">`,
    );
    const keys = `${jaFirst ? '      <key macro="lang-group"/>\n' : ''}      <key macro="ja-sort"/>\n`;
    return replaceOnce(block, '<sort>\n', `<sort>\n${keys}`);
  });

  return { file: `${file}.csl`, xml };
}

export default () => [
  variant({
    file: 'chicago-notes-bibliography-ja-mixed-ja-first',
    title: 'Chicago Manual of Style 18th edition（注・文献目録方式、和文先）',
    jaFirst: true,
  }),
  variant({
    file: 'chicago-notes-bibliography-ja-mixed-western-first',
    title: 'Chicago Manual of Style 18th edition（注・文献目録方式、欧文先）',
    jaFirst: false,
  }),
];
