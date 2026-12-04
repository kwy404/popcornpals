// One version for every script and stylesheet the pages load: the first 10 hex
// characters of a sha256 over the asset sources. Pages and modules ask for
// their files with ?v=<version>, so a browser that cached an old site.js or
// main.js never runs it against new markup. Existing ?v= stamps are ignored
// while hashing, and so are CRLF line endings, so the result does not depend
// on what is stamped already or on how the checkout converts lines.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const STAMP = /\?v=[0-9a-f]{10}/g;

function sources() {
  const list = ['docs/site/site.js', 'docs/site/site.css', 'docs/fonts/fonts.css', 'docs/fonts/ja/mochiy-pop-one.css', 'docs/app/app.css'];
  for (const dir of ['src', 'docs/app/js']) {
    for (const name of readdirSync(join(root, dir)).sort()) if (name.endsWith('.js')) list.push(`${dir}/${name}`);
  }
  return list;
}

export function assetVersion() {
  const h = createHash('sha256');
  for (const rel of sources()) {
    const file = join(root, rel);
    if (existsSync(file)) h.update(readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(STAMP, ''));
  }
  return h.digest('hex').slice(0, 10);
}

/** Adds ?v= to the relative module imports of a script: from './x.js', import('./x.js'), new URL('./x.js', import.meta.url). */
export function stampImports(text, v) {
  return text
    .replace(/(\bfrom\s*['"]|\bimport\s*\(\s*['"])(\.{1,2}\/[^'"?]+\.js)(\?v=[0-9a-f]{10})?(['"])/g, `$1$2?v=${v}$4`)
    .replace(/(new URL\(\s*['"])(\.{1,2}\/[^'"?]+\.js)(\?v=[0-9a-f]{10})?(['"]\s*,\s*import\.meta\.url)/g, `$1$2?v=${v}$4`);
}
