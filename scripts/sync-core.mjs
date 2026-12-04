// The shared modules live in src/ and are tested there. GitHub Pages only
// serves docs/, so this copies them to docs/app/core/. It also stamps the
// asset version (scripts/asset-version.mjs) on what the app loads: the
// relative imports in the copies and in docs/app/js/, the app.css and main.js
// URLs in docs/app/index.html, and the service worker's cache name. With
// --check it fails when anything is stale (used in CI).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { assetVersion, stampImports } from './asset-version.mjs';

const from = 'src';
const to = 'docs/app/core';
const check = process.argv.includes('--check');
const banner = '// Copied from src/ by scripts/sync-core.mjs. Edit the file in src/ instead.\n';
const names = readdirSync(from).filter((f) => f.endsWith('.js'));
const stale = [];
const v = assetVersion();

if (!check) mkdirSync(to, { recursive: true });
for (const name of names) {
  const want = banner + stampImports(readFileSync(join(from, name), 'utf8'), v);
  const target = join(to, name);
  const have = existsSync(target) ? readFileSync(target, 'utf8') : null;
  if (have === want) continue;
  if (check) stale.push(target);
  else writeFileSync(target, want);
}
if (existsSync(to)) {
  for (const name of readdirSync(to)) {
    if (names.includes(name)) continue;
    if (check) stale.push(`${join(to, name)} (no source)`);
    else rmSync(join(to, name));
  }
}

// Hand written app files get the version stamped in place.
function stamp(file, fn) {
  const have = readFileSync(file, 'utf8');
  const want = fn(have);
  if (want === have) return;
  if (check) stale.push(file);
  else writeFileSync(file, want);
}
for (const name of readdirSync('docs/app/js')) {
  if (name.endsWith('.js')) stamp(join('docs/app/js', name), (text) => stampImports(text, v));
}
stamp('docs/app/index.html', (text) => {
  const out = text.replace(/(href|src)="(app\.css|js\/main\.js)(\?v=[0-9a-f]{10})?"/g, `$1="$2?v=${v}"`);
  if (!out.includes(`app.css?v=${v}`) || !out.includes(`js/main.js?v=${v}`)) throw new Error('docs/app/index.html asset URLs changed: update scripts/sync-core.mjs');
  return out;
});
stamp('docs/app/sw.js', (text) => {
  const out = text.replace(/const VERSION = '[0-9a-f]{10}';/, `const VERSION = '${v}';`);
  if (!out.includes(`const VERSION = '${v}';`)) throw new Error('docs/app/sw.js VERSION line changed: update scripts/sync-core.mjs');
  return out;
});

if (stale.length) {
  console.error(`core copies are stale, run npm run core:\n${stale.join('\n')}`);
  process.exit(1);
}
console.log(check ? `core: ${names.length} modules in sync, asset version ${v}` : `core: ${names.length} modules copied to ${to}, asset version ${v}`);
