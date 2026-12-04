import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LANGS, STRINGS, pickLang, translate } from '../docs/app/js/i18n.js';

const html = readFileSync('docs/app/index.html', 'utf8');
const scripts = readdirSync('docs/app/js').map((f) => readFileSync(`docs/app/js/${f}`, 'utf8'));
const used = new Set();
for (const text of [html, ...scripts]) for (const m of text.matchAll(/\bt\('([a-zA-Z][\w.-]*)'/g)) used.add(m[1]);

describe('app strings', () => {
  it('has every key in English, Portuguese, Spanish and Japanese', () => {
    expect(Object.keys(STRINGS).sort()).toEqual([...LANGS].sort());
    for (const lang of LANGS) {
      expect(Object.keys(STRINGS[lang]).sort(), lang).toEqual(Object.keys(STRINGS.en).sort());
      for (const [k, v] of Object.entries(STRINGS[lang])) expect(v.trim(), `${lang} ${k}`).not.toBe('');
    }
  });

  it('defines every key the page and the scripts use', () => {
    const missing = [...used].filter((k) => !k.endsWith('.') && !(k in STRINGS.en));
    expect(missing).toEqual([]);
  });

  it('keeps the same placeholders in every language', () => {
    const vars = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const lang of LANGS) for (const k of Object.keys(STRINGS.en)) expect(vars(STRINGS[lang][k]), `${lang} ${k}`).toEqual(vars(STRINGS.en[k]));
  });

  it('fills placeholders and picks the language', () => {
    expect(translate('en', 'room.watching', { n: 3, max: 5 })).toBe('3 of 5 watching');
    expect(translate('pt', 'room.watching', { n: 3, max: 5 })).toBe('3 de 5 assistindo');
    expect(translate('pt', 'nope.key')).toBe('nope.key');
    expect(pickLang(null, ['pt-BR', 'en'])).toBe('pt');
    expect(pickLang(null, ['de-DE'])).toBe('en');
    expect(pickLang('en', ['pt-BR'])).toBe('en');
    expect(pickLang(null, ['es-MX', 'en'])).toBe('es');
    expect(pickLang(null, ['ja'])).toBe('ja');
    expect(pickLang('ja', ['en'])).toBe('ja');
    expect(pickLang('xx', ['de', 'pt-PT'])).toBe('pt');
    expect(translate('es', 'room.watching', { n: 2, max: 5 })).toContain('2');
  });

  it('shows three ways in: the six words, the QR code and the invite link with a Copy button', () => {
    const start = html.indexOf(`v-if="S.invite.stage === 'waiting'"`);
    const invite = html.slice(start, html.indexOf(`v-if="S.invite.stage === 'connecting'"`, start));
    expect(invite).toContain('invite-words');
    expect(invite).toContain('qr-box');
    expect(invite).toMatch(/<input id="invite-link"[^>]*readonly[^>]*:value="S.invite.link"/);
    expect(invite).toContain('id="copy-link"');
  });

  it('has no confirmation step anywhere: no words to read back, no host approval', () => {
    const main = readFileSync('docs/app/js/main.js', 'utf8');
    expect(html).not.toMatch(/confirm-word|confirm-words|confirm-go|join-confirm|confirmInvite/);
    expect(html).not.toContain("stage === 'confirm'");
    expect(main).not.toMatch(/hold: true|confirmHeld|expectPairing|confirmationWords|stage = 'confirm'/);
    for (const lang of LANGS) {
      const keys = Object.keys(STRINGS[lang]).filter((k) => /^(join|invite)\.(confirm|wrong|refused)/.test(k));
      expect(keys, lang).toEqual([]);
    }
  });

  it('offers microphone, camera and speaker pickers in the settings', () => {
    for (const id of ['dev-mic', 'dev-cam', 'dev-out']) {
      expect(html).toMatch(new RegExp(`id="${id}" role="combobox" aria-haspopup="listbox"`));
      expect(html).toContain(`id="${id}-list" role="listbox"`);
    }
  });

  it('shows no browser default select, range, checkbox, radio, number, color or datalist', () => {
    expect(html).not.toMatch(/<select|<datalist|list="/);
    for (const m of html.matchAll(/<input[^>]*>/g)) expect(m[0], m[0]).not.toMatch(/type="(range|checkbox|radio|number|color|date|time)"/);
    for (const m of html.matchAll(/<input[^>]*type="file"[^>]*>/g)) expect(m[0]).toContain(' hidden');
    expect(html).toContain('id="scrub" data-slider role="slider"');
    expect(html).toContain('id="duck" role="switch"');
  });

  it('binds text inside code, pre and textarea with v-text, which Voodoo does not interpolate', () => {
    expect(html.match(/<(code|pre|textarea)[^>]*>[^<]*{/g)).toBeNull();
  });

  it('loads Monsoon 0.2.1 and Voodoo.js 1.1.1 and uses only relative paths', () => {
    expect(html).toContain('https://cdn.jsdelivr.net/npm/monsooncss@0.2.1/dist/monsoon.min.css');
    expect(html).toContain('https://cdn.jsdelivr.net/npm/voodoojs@1.1.1/dist/voodoo.full.min.js');
    for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) expect(m[1].startsWith('/'), m[1]).toBe(false);
  });

  it('caches every app script in the service worker', () => {
    const sw = readFileSync('docs/app/sw.js', 'utf8');
    for (const f of readdirSync('docs/app/js')) expect(sw, f).toContain(`'js/${f}'`);
    for (const f of readdirSync('docs/app/core')) expect(sw, f).toContain(`'core/${f}'`);
  });
});
