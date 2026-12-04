// Renders the social cards (1200 x 630 PNG) of the four home pages from the
// same drive-in art as the site: docs/og.png, docs/og-pt.png, docs/og-es.png
// and docs/og-ja.png. Uses a local Chromium build (see test/browser.mjs).
//   node scripts/site/og.mjs
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { findBrowser } from '../../test/browser.mjs';
import { lot, sky } from './art.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const docs = pathToFileURL(join(root, 'docs')).href + '/';
const LANGS = ['en', 'pt', 'es', 'ja'];

const card = (lang) => {
  const t = JSON.parse(readFileSync(join(root, 'scripts', 'site', 'i18n', `${lang}.json`), 'utf8'));
  return `<!doctype html><html lang="${lang}" data-theme="dark"><head><meta charset="utf-8"><base href="${docs}">
<link rel="stylesheet" href="fonts/fonts.css">${lang === 'ja' ? '<link rel="stylesheet" href="fonts/ja/mochiy-pop-one.css">' : ''}
<link rel="stylesheet" href="site/site.css">
<style>
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
.og { position: relative; width: 1200px; height: 630px; overflow: hidden; isolation: isolate; background: linear-gradient(180deg, var(--a-sky1), var(--a-sky2) 60%, var(--a-sky3)); }
.og .pp-screen { position: absolute; left: 170px; right: 170px; top: 44px; padding: 34px 40px 36px; }
.og .pp-screen > * { animation: none !important; }
.og h1 { font-size: 64px; margin-top: 4px; }
.og .brand { font-size: 46px; }
.og .pp-lot { position: absolute; left: 0; right: 0; bottom: 0; height: 250px; margin: 0; }
</style></head><body class="pp-site pp-lang-${lang}"><div class="og">
<div class="pp-sky">${sky()}</div><div class="pp-beam"></div>
<div class="pp-screen"><p class="pp-neon pp-on-screen brand">popcornpals</p><h1><span class="pp-h1a">${t['hero.title1']}</span> <span class="pp-h1b">${t['hero.title2']}</span></h1></div>
<div class="pp-lot">${lot()}</div></div></body></html>`;
};

const profile = mkdtempSync(join(tmpdir(), 'pp-og-'));
const context = await chromium.launchPersistentContext(profile, { executablePath: process.env.BROWSER || findBrowser(), headless: true, viewport: { width: 1200, height: 630 } });
try {
  const page = await context.newPage();
  for (const lang of LANGS) {
    const html = join(profile, `og-${lang}.html`);
    writeFileSync(html, card(lang));
    await page.goto(pathToFileURL(html).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const out = join(root, 'docs', lang === 'en' ? 'og.png' : `og-${lang}.png`);
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log(`wrote ${out}`);
  }
} finally {
  await context.close();
  rmSync(profile, { recursive: true, force: true });
}
