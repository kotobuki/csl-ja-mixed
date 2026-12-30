// 指定した版の Zotero に含まれる引用エンジン（citeproc-js）を .cache/ に取得する。
// 使い方: node scripts/fetch-zotero-engine.mjs 7.0.0 11.0.0
// 取得したファイルは別のライセンスなので、コミットしない（.gitignore で除外）。
import { mkdirSync, writeFileSync } from 'node:fs';

const cache = new URL('../.cache/', import.meta.url);
const versions = process.argv.slice(2);
if (!versions.length) {
  console.error('Zoteroのバージョンを指定してください（例: 11.0.0）');
  process.exit(1);
}

mkdirSync(cache, { recursive: true });
for (const version of versions) {
  const url = `https://raw.githubusercontent.com/zotero/zotero/${version}/chrome/content/zotero/xpcom/citeproc.js`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  writeFileSync(new URL(`citeproc-zotero-${version}.js`, cache), await response.text());
  console.log(`citeproc-zotero-${version}.js`);
}
