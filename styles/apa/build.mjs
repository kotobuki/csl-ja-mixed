// APA 7th（和欧混在）の生成定義。和文は、日本認知科学会『認知科学』の文献引用スタイル（2021版）を参考にする。
// upstream.csl（公式スタイル、無改変）に和文書式を加える。和文と欧文を分けずに並べるため、スタイルは1つだけ。
import { readFileSync } from 'node:fs';
import { replaceOnce, replaceBlock } from '../../scripts/edit.mjs';
import { JA, REPO, addJaTerms, setInfo, sharedMacros } from '../shared/shared.mjs';

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8');

const FILE = 'apa-ja-mixed';
const JCSS = 'https://www.jcss.gr.jp/documents/ref-style.html';
// 出力が変わる変更をしたら更新する（UTC）。
const UPDATED = '2026-12-31T00:00:00+00:00';

const SUMMARY =
  'Zotero公式の APA Style 7th edition に和文書式を加えた非公式の改変版。和文の書式は、日本認知科学会『認知科学』の文献引用スタイル（2021版）にできるだけ準拠しているが、同学会が作成・承認したものではない。漢字やカナの姓と名の間の半角スペースが自動では入らないなど、制約がある。言語欄で和欧を切り替える（CSL-M の複数レイアウトを使用）。';

// 新聞記事などの月日は、和文でも「2013, July 8」と英語で書く。
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default () => {
  // default-locale は en-US のままにする。ja にすると、欧文の題名の大文字化と句読点の位置が崩れる。
  let xml = replaceOnce(
    read('upstream.csl'),
    'page-range-format="expanded" version="1.0"',
    'page-range-format="expanded" version="1.0" default-locale="en-US" default-locale-sort="en"',
  );
  xml = addJaTerms(xml, {
    'et-al': '他',
    ...Object.fromEntries(MONTHS.map((name, i) => [`month-${String(i + 1).padStart(2, '0')}`, name])),
  });
  // 用語のうち、単数と複数で形が変わるもの、短縮形のもの。
  xml = replaceOnce(xml, '      <term name="et-al">他</term>\n', `      <term name="et-al">他</term>
      <term form="short" name="no date">n.d.</term>
      <term form="short" name="page">
        <single>p.</single>
        <multiple>pp.</multiple>
      </term>
`);
  xml = setInfo(xml, {
    from: 'apa', id: `${REPO}/${FILE}`, file: FILE, updated: UPDATED, summary: SUMMARY, links: [JCSS],
    title: 'APA Style 7th edition（和欧混在、『認知科学』参考・非公式）',
  });

  const start = '  <!-- ==================== 和文書式（追加部分） ==================== -->\n';
  const macros = replaceOnce(read('ja-macros.xml'), start, start + sharedMacros('ja-title', 'ja-locator'));
  xml = replaceOnce(xml, '  <citation ', `${macros}  <citation `);

  xml = replaceBlock(xml, '  <citation ', '</citation>', (block) => {
    block = replaceOnce(
      block,
      '    <layout delimiter="; " prefix="(" suffix=")">',
      `    <layout delimiter="; " locale="${JA}" prefix="(" suffix=")"><text macro="ja-apa-cite"/></layout>\n    <layout delimiter="; " prefix="(" suffix=")">`,
    );
    block = replaceOnce(block, '<key macro="date-sort"/>', '<key macro="ja-apa-date-sort"/>');
    return replaceOnce(block, '<key macro="author-sort" names-min="3" names-use-first="1"/>', '<key macro="ja-apa-sort" names-min="3" names-use-first="1"/>');
  });
  xml = replaceBlock(xml, '  <bibliography ', '</bibliography>', (block) => {
    block = replaceOnce(block, '    <layout>\n', `    <layout locale="${JA}"><text macro="ja-apa-bib"/></layout>\n    <layout>\n`);
    block = replaceOnce(block, '<key macro="date-sort"/>', '<key macro="ja-apa-date-sort"/>');
    return replaceOnce(block, '<key macro="author-sort"/>', '<key macro="ja-apa-sort"/>');
  });

  return [{ file: `${FILE}.csl`, xml }];
};
