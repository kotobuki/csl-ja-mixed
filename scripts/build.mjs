// styles/*/build.mjs を実行し、公開用の .csl をリポジトリ直下に書き出す。
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = new URL('../', import.meta.url);

export async function buildAll() {
  const styles = new URL('styles/', root);
  const outputs = [];
  for (const name of readdirSync(styles).sort()) {
    const definition = new URL(`${name}/build.mjs`, styles);
    if (!existsSync(definition)) continue;
    outputs.push(...(await import(definition.href)).default());
  }
  return outputs;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const { file, xml } of await buildAll()) {
    writeFileSync(new URL(file, root), xml);
    console.log(file);
  }
}
