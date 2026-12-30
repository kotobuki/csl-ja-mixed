// 欧文の出力を公式スタイルと比べるための、架空の文献データ。
const types = [
  'book', 'chapter', 'article-journal', 'article-magazine', 'article-newspaper', 'thesis', 'webpage',
  'report', 'paper-conference', 'motion_picture', 'manuscript', 'entry-encyclopedia',
];
const name = (family, given) => [{ family, given }];

export const westernItems = ['en', 'fr', 'de', undefined].flatMap((language, l) =>
  types.map((type, t) => ({
    id: `${type}-${language}`, type, language,
    author: name(`Name${String.fromCharCode(65 + t)}${l}`, 'Ann'), editor: name('Ed', 'Di'), translator: name('Tr', 'Cy'),
    title: 'some title of the thing: a study', 'container-title': 'some container', publisher: 'Example Press',
    volume: '2', issue: '3', page: '101-108', URL: 'https://example.com',
    issued: { 'date-parts': [[1990 + t]] }, accessed: { 'date-parts': [[2026, 1, 2]] },
    ...(t % 3 === 0 && { 'original-date': { 'date-parts': [[1900]] } }),
  })));

export const westernCitations = westernItems.map(({ id }) => [{ id, locator: '5', label: 'page' }]);
