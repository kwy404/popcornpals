// Fails when a site string is missing or broken in any language: every key of
// en.json must exist in pt, es and ja, be non empty, keep the same {placeholders}
// and HTML tags, and every key the template uses must exist. Titles stay under
// 60 characters and descriptions under 155.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('.', import.meta.url));
const LANGS = ['en', 'pt', 'es', 'ja'];
const S = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(join(dir, 'i18n', `${l}.json`), 'utf8'))]));
const marks = (s) => (String(s).match(/\{\w+\}|<[^>]+>/g) || []).sort().join(' ');
const DASH = new RegExp(`[${String.fromCharCode(0x2013, 0x2014, 0x2015)}]`);
const problems = [];

const template = readFileSync(join(dir, 'build-site.mjs'), 'utf8');
const used = new Set([...template.matchAll(/\bt\(\s*['`]([\w.]+)['`]/g)].map((m) => m[1]));
// Keys built from a number in a loop, such as faq.q1 to faq.q8.
for (const m of template.matchAll(/t\(`([\w.]+)\$\{\w+\}([\w.]*)`/g)) {
  for (const k of Object.keys(S.en)) if (k.startsWith(m[1]) && k.endsWith(m[2]) && /^\d+$/.test(k.slice(m[1].length, k.length - m[2].length || undefined))) used.add(k);
}
for (const k of used) if (!(k in S.en)) problems.push(`template uses ${k}, which en.json does not define`);

for (const lang of LANGS) {
  const keys = Object.keys(S[lang]);
  for (const k of Object.keys(S.en)) {
    const v = S[lang][k];
    if (v == null) {
      problems.push(`${lang}: missing ${k}`);
      continue;
    }
    if (!String(v).trim()) problems.push(`${lang}: empty ${k}`);
    if (marks(v) !== marks(S.en[k])) problems.push(`${lang}: ${k} has different placeholders or tags`);
    if (DASH.test(v)) problems.push(`${lang}: ${k} has a long dash`);
  }
  for (const k of keys) if (!(k in S.en)) problems.push(`${lang}: extra key ${k}`);
  if ([...S[lang]['meta.title']].length >= 60) problems.push(`${lang}: meta.title is 60 characters or more`);
  if ([...S[lang]['meta.description']].length >= 155) problems.push(`${lang}: meta.description is 155 characters or more`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`site strings: ${Object.keys(S.en).length} keys in ${LANGS.join(', ')}, ${used.size} used by the template, all present`);
