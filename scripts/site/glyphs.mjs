// The site icons come from glyphfox (https://github.com/kwy404/glyphfox) and
// are inlined at build time as one sprite, so the page makes no icon request.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const pkg = join(root, 'node_modules', 'glyphfox');
const ICONS = JSON.parse(readFileSync(join(pkg, 'dist', 'icons.json'), 'utf8'));
export const GLYPHFOX_VERSION = JSON.parse(readFileSync(join(pkg, 'package.json'), 'utf8')).version;

const MAP = {
  play: 'play',
  file: 'file',
  screen: 'monitor',
  mic: 'mic',
  chat: 'message-circle',
  users: 'users',
  lock: 'lock',
  qr: 'qr-code',
  popcorn: 'popcorn',
  sun: 'sun',
  moon: 'moon',
  info: 'circle-info',
  copy: 'copy',
  check: 'check',
  sync: 'sync',
  queue: 'playlist',
  globe: 'globe',
  crown: 'crown',
  ticket: 'ticket',
  arrow: 'arrow-right',
  download: 'download',
  archive: 'file-archive',
  toggle: 'toggle-right',
  folder: 'folder-open',
  car: 'car',
  film: 'film',
  speaker: 'speaker',
  link: 'link',
  chevron: 'chevron-down',
  github: 'brand-github',
  linkedin: 'brand-linkedin',
  heart: 'heart',
  shield: 'shield',
  video: 'video',
  puzzle: 'puzzle',
  help: 'circle-help',
  sparkles: 'sparkles',
};

export const GLYPH_NAMES = Object.keys(MAP);

/** The sprite symbols, stroked with currentColor as glyphfox draws them. */
export function glyphSymbols(names = GLYPH_NAMES) {
  return names
    .map((n) => {
      const g = ICONS[MAP[n]];
      if (!g) throw new Error(`glyphfox has no icon named ${MAP[n]}`);
      return `<symbol id="i-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${g.body}</symbol>`;
    })
    .join('');
}

/** One icon from the sprite. */
export const ic = (name, cls = '') => {
  if (!MAP[name]) throw new Error(`unknown site icon ${name}`);
  return `<svg class="pp-ic${cls ? ` ${cls}` : ''}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
};
