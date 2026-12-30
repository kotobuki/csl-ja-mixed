import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { westernCitations, westernItems } from '../../test/western.mjs';

const upstream = readFileSync(new URL('upstream.csl', import.meta.url), 'utf8');
const own = (built) => built.filter((b) => b.file.startsWith('chicago-notes-bibliography-'));
const book = (id, extra) => ({
  id, type: 'book', language: 'ja', author: [{ family: '青木', given: '花子' }], title: `架空の本${id}`,
  publisher: '架空書店', issued: { 'date-parts': [[2020]] }, ...extra,
});

export default {
  '欧文の出力が、意図した違いを除いて公式スタイルと同じ'({ built, engine, render }) {
    // 1回目の注と、2回目以降の注の両方を比べる
    const citations = [...westernItems.map(({ id }) => [{ id }]), ...westernCitations];
    const official = render(engine, upstream, westernItems, citations);
    // 意図した違い：ページ範囲を省略しない
    const page = (s) => s.replaceAll('101–108', '101–8');
    assert.equal(own(built).length, 2);
    for (const { file, xml } of own(built)) {
      const ours = render(engine, xml, westernItems, citations);
      assert.deepEqual(ours.bibliography.map(page), official.bibliography, file);
      assert.deepEqual(ours.citations.map(page), official.citations, file);
    }
  },
  '1つの注に和文と欧文を並べても、末尾の句読点が重ならない'({ built, engine, render }) {
    const ja = book('A', { note: 'Original Author: Ann Doe\nOriginal Title: A book' });
    const items = [ja, book('B'), { ...book('C'), language: 'en', author: [{ family: 'Doe', given: 'Ann' }] }];
    const pairs = items.flatMap(({ id }) => items.filter((i) => i.id !== id).map((i) => [{ id }, { id: i.id }]));
    for (const { file, xml } of own(built)) {
      for (const pair of pairs) {
        const [note] = render(engine, xml, items, [pair]).citations;
        assert.doesNotMatch(note, /。[;.。]|\.。/, `${file}: ${note}`);
        assert.match(note, pair[1].id === 'C' ? /[^.]\.$/ : /[^。]。$/, `${file}: ${note}`);
      }
    }
  },
};
