import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { westernCitations, westernItems } from '../../test/western.mjs';

const upstream = readFileSync(new URL('upstream.csl', import.meta.url), 'utf8');
const own = (built) => built.find((b) => b.file === 'apa-ja-mixed.csl').xml;
const item = (id, family, extra) => ({
  id, type: 'book', language: 'ja', author: [{ family, given: '某' }], title: '架空の本',
  publisher: '架空書店', issued: { 'date-parts': [[2020]] }, ...extra,
});

export default {
  '欧文の出力が公式スタイルと同じ'({ built, engine, render }) {
    const official = render(engine, upstream, westernItems, westernCitations);
    const ours = render(engine, own(built), westernItems, westernCitations);
    assert.deepEqual(ours.bibliography, official.bibliography);
    assert.deepEqual(ours.citations, official.citations);
  },
  '和文と欧文が、アルファベット順に混ざって並ぶ'({ built, engine, render }) {
    const items = [
      item('青木', '青木', { note: 'name-latin: Aoki, Bo' }),
      { ...item('Doe', 'Doe'), language: 'en' },
      item('訳書1975', 'ミンス', { language: 'jpn', issued: { 'date-parts': [[1999]] }, note: 'Original Author: Minsk || Ann\nOriginal Title: One\nOriginal Date: 1975' }),
      { ...item('Minsk1980', 'Minsk', { author: [{ family: 'Minsk', given: 'Ann' }] }), language: 'en', issued: { 'date-parts': [[1980]] } },
      item('訳書1986', 'ミンス', { language: 'jpn', issued: { 'date-parts': [[1990]] }, note: 'Original Author: Minsk || Ann\nOriginal Title: Two\nOriginal Date: 1986' }),
      item('山本', '山本', { note: 'name-latin: Yamamoto, Bo' }),
    ];
    const { order } = render(engine, own(built), items.toReversed());
    assert.deepEqual(order, items.map(({ id }) => id));
  },
  '3人以上の著者を区別するとき、「他」の前に「・」を入れない'({ built, engine, render }) {
    const people = (...names) => ({ author: names.map((family) => ({ family, given: '某' })) });
    const items = [item('a', '', people('榎木', '小田', '清水', '小島')), item('b', '', people('榎木', '小田', '松井', '米井'))];
    const { citations } = render(engine, own(built), items, [[{ id: 'a' }], [{ id: 'b' }]]);
    assert.deepEqual(citations, ['(榎木・小田・清水他, 2020)', '(榎木・小田・松井他, 2020)']);
  },
  'name-apa の姓と名を、言語に応じてつなぐ': ({ built, engine, render }) => {
    const { xml } = built.find(({ file }) => file === 'apa-ja-mixed.csl');
    const author = [{ family: '山田', given: '太郎' }, { family: '佐藤', given: '花子' }];
    const output = (language, value) => render(engine, xml, [{ id: '1', type: 'book', language, title: '題名', author, note: `name-apa: ${value}` }]).bibliography[0];
    assert.ok(output('jpn', 'ロッシ || A.・ベルナ || L.').startsWith('ロッシ, A.・ベルナ, L. '));
    assert.ok(output('ja', '山田 || 太郎・佐藤 || 花子').startsWith('山田 太郎・佐藤 花子 '));
    assert.ok(output('ja', '山田 太郎・アルバ, M.').startsWith('山田 太郎・アルバ, M. '));
  },
};
