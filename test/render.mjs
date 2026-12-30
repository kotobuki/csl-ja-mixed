// スタイルと文献データから、目録と本文中の引用を文字列にする。
import { createRequire } from 'node:module';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

const require = createRequire(import.meta.url);
const root = new URL('../', import.meta.url);

// npm の citeproc に加え、.cache/ に取得済みの Zotero 同梱版があれば、それも使う。
export function engines() {
  const list = [{ name: 'npm citeproc', CSL: require('citeproc') }];
  const cache = new URL('.cache/', root);
  if (existsSync(cache)) {
    for (const file of readdirSync(cache).filter((f) => /^citeproc-zotero-.*\.js$/.test(f)).sort()) {
      const source = readFileSync(new URL(file, cache), 'utf8');
      const load = new Function('module', 'exports', 'Zotero', `${source}\n;return CSL;`);
      list.push({ name: file.replace(/\.js$/, ''), CSL: load({ exports: {} }, {}, { debug() {} }) });
    }
  }
  return list;
}

const locale = (lang) => {
  const file = new URL(`locales/locales-${lang}.xml`, import.meta.url);
  return readFileSync(existsSync(file) ? file : new URL('locales/locales-en-US.xml', import.meta.url), 'utf8');
};

// Zotero は「その他（Extra）」欄のうち、CSLの標準の項目名だけを、小文字とハイフンに直してからエンジンに渡す
// （「Original Title」→「original-title」）。独自の項目名は変えないので、利用者が小文字で書く必要がある。それを再現する。
const STANDARD = new Set([
  'annote', 'editorial-director', 'genre', 'original-author', 'original-date', 'original-publisher',
  'original-publisher-place', 'original-title', 'status', 'translator',
]);
const normalizeExtra = (note) =>
  note.replace(/^([A-Za-z -]+)(:\s*.+)/gm, (line, key, value) => {
    const name = key.toLowerCase().replace(/ /g, '-');
    return STANDARD.has(name) ? name + value : line;
  });

const clean = (html) =>
  html
    .replace(/<\/?div[^>]*>/g, '')
    .replace(/<\/?a\b[^>]*>/g, '')
    .replace(/<\/?i>/g, '*')
    .replace(/&#38;/g, '&')
    .trim();

export function render(CSL, xml, items, citations = []) {
  const byId = new Map(
    items.map((item) => [item.id, item.note ? { ...item, note: normalizeExtra(item.note) } : item]),
  );
  const engine = new CSL.Engine(
    { retrieveLocale: locale, retrieveItem: (id) => structuredClone(byId.get(id)) },
    xml,
    'en-US',
    false,
  );
  engine.setOutputFormat('html');
  engine.opt.development_extensions.wrap_url_and_doi = true;
  engine.opt.development_extensions.parse_names = false;
  engine.updateItems([...byId.keys()]);
  // 注の方式では、1回目と2回目以降で形が変わるため、文書の先頭から順に注を並べて組み立てる。
  const isNote = /<style[^>]* class="note"/.test(xml);
  const notes = isNote && engine.rebuildProcessorState(
    citations.map((citationItems, i) => ({
      citationID: `c${i}`, citationItems: structuredClone(citationItems), properties: { noteIndex: i + 1 },
    })),
    'html',
  ).map(([, , text]) => clean(text));
  // 注を組み立てると、引用していない文献が目録から外れるため、改めて全件を登録する。
  if (isNote) engine.updateUncitedItems([...byId.keys()]);
  const [meta, entries] = engine.makeBibliography();
  return {
    order: meta.entry_ids.map(([id]) => id),
    bibliography: entries.map(clean),
    citations: isNote
      ? notes
      : citations.map((cluster) => clean(engine.makeCitationCluster(cluster))),
  };
}
