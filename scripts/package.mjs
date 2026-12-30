// リリースに添付するファイルを dist/ に用意する。
// - 各 .csl と、それらに README.md を加えた zip
// - CHANGELOG.md から取り出した、このバージョンの説明（notes.md）
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = `${root}dist`;
const { name, version } = JSON.parse(readFileSync(`${root}package.json`, 'utf8'));

const sections = readFileSync(`${root}CHANGELOG.md`, 'utf8').split(/^## /m).slice(1);
const section = sections.find((s) => s.split(/\s/, 1)[0] === version);
if (!section) throw new Error(`CHANGELOG.md に ${version} の項目がありません`);

rmSync(dist, { recursive: true, force: true });
const folder = `${name}-${version}`;
mkdirSync(`${dist}/${folder}`, { recursive: true });

const styles = readdirSync(root).filter((f) => f.endsWith('.csl'));
for (const file of styles) copyFileSync(`${root}${file}`, `${dist}/${file}`);
for (const file of [...styles, 'README.md']) copyFileSync(`${root}${file}`, `${dist}/${folder}/${file}`);
execFileSync('zip', ['-qr', `${folder}.zip`, folder], { cwd: dist });
rmSync(`${dist}/${folder}`, { recursive: true });

writeFileSync(`${dist}/notes.md`, `${section.slice(section.indexOf('\n')).trim()}\n`);
console.log(readdirSync(dist).join('\n'));
