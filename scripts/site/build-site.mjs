// Builds the landing page in four languages from one template and the strings
// in scripts/site/i18n/: docs/index.html (English), docs/pt/, docs/es/ and
// docs/ja/, plus docs/404.html, docs/sitemap.xml and docs/robots.txt.
//   node scripts/site/build-site.mjs           write the pages
//   node scripts/site/build-site.mjs --check   fail if a page is out of date
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { boothArt, closedArt, finaleArt, lot, parkedArt, phoneArt, privacyArt, scaffold, sky, speakerArt } from './art.mjs';
import { GLYPHFOX_VERSION, glyphSymbols, ic } from './glyphs.mjs';
import { assetVersion } from '../asset-version.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const read = (rel) => readFileSync(join(root, rel), 'utf8');
const SITE = 'https://kwy404.github.io/popcornpals/';
const LANGS = ['en', 'pt', 'es', 'ja'];
const HTML_LANG = { en: 'en', pt: 'pt-BR', es: 'es', ja: 'ja' };
const NAMES = { en: 'English', pt: 'Português', es: 'Español', ja: '日本語' };
const MONSOON = 'https://cdn.jsdelivr.net/npm/monsooncss@0.2.1/dist/monsoon.min.css';
const VOODOO = 'https://cdn.jsdelivr.net/npm/voodoojs@1.1.1/dist/voodoo.full.min.js';
const LASTMOD = '2026-12-04';
// Pages ask for their scripts and stylesheets with ?v=<hash of the sources>.
const V = assetVersion();

const strings = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(read(`scripts/site/i18n/${l}.json`))]));
const ext = JSON.parse(read('docs/extension/latest.json'));
const extKb = `${Math.round(ext.bytes / 1024)} KB`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const plain = (s) => String(s).replace(/<[^>]+>/g, '');
const pageUrl = (lang) => (lang === 'en' ? SITE : `${SITE}${lang}/`);

function translator(lang) {
  return (key, vars) => {
    let s = strings[lang][key];
    if (s == null) throw new Error(`missing string ${lang}:${key}`);
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
    return s;
  };
}

// Runs first in the head: picks the theme (saved, else the system one) and
// forbids forced dark modes from repainting it. Voodoo.js stores the toggle
// choice in localStorage under voodoo:theme.
const THEME_JS = `(function(){var r=document.documentElement,q=matchMedia('(prefers-color-scheme: light)');function cur(){var a=r.getAttribute('data-theme');return a==='light'||a==='dark'?a:q.matches?'light':'dark'}function p(){var c='only '+cur(),m=document.querySelector('meta[name=color-scheme]');if(r.style.colorScheme!==c)r.style.colorScheme=c;if(m&&m.content!==c)m.content=c;var tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=cur()==='light'?'#fbe6d4':'#110e26'}try{var t=localStorage.getItem('voodoo:theme');if(t&&t.charAt(0)==='"')t=JSON.parse(t);if(t==='light'||t==='dark')r.setAttribute('data-theme',t);else r.setAttribute('data-theme',q.matches?'light':'dark')}catch(e){r.setAttribute('data-theme',q.matches?'light':'dark')}try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)r.classList.add('pp-motion')}catch(e){}p();new MutationObserver(p).observe(r,{attributes:true,attributeFilter:['data-theme','style']});document.addEventListener('DOMContentLoaded',p)})();`;

// On the English home only: a first visit from a Portuguese, Spanish or
// Japanese browser goes to that language once. The choice is remembered.
const LANG_JS = `(function(){try{if(localStorage.getItem('pp:lang'))return;var l=(navigator.languages&&navigator.languages[0]||navigator.language||'').toLowerCase().slice(0,2);localStorage.setItem('pp:lang',JSON.stringify(l==='pt'||l==='es'||l==='ja'?l:'en'));if(l==='pt'||l==='es'||l==='ja')location.replace(l+'/'+location.hash)}catch(e){}})();`;

function head({ lang, t, base, title, description, canonical, alternates, ogImage, noindex = false, jsonld = [] }) {
  const alt = alternates
    ? [...LANGS.map((l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${pageUrl(l)}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}">`].join('\n')
    : '';
  return `<!doctype html>
<html lang="${HTML_LANG[lang]}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#110e26">
<script>${THEME_JS}</script>
${lang === 'en' && !noindex ? `<script>${LANG_JS}</script>\n` : ''}<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
${alt}
<meta name="author" content="Alexandre Kohler">
<meta property="og:type" content="website">
<meta property="og:site_name" content="popcornpals">
<meta property="og:locale" content="${t('locale')}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t('meta.ogAlt'))}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}fonts/righteous-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}fonts/fonts.css?v=${V}">
${lang === 'ja' ? `<link rel="stylesheet" href="${base}fonts/ja/mochiy-pop-one.css?v=${V}">\n` : ''}<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="${MONSOON}">
<link rel="stylesheet" href="${base}site/site.css?v=${V}">
<script src="${VOODOO}" data-manual defer></script>
<script type="module" src="${base}site/site.js?v=${V}"></script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>`;
}

function topBar({ lang, t, base, home }) {
  const link = (l) => (l === 'en' ? `${base}` : `${base}${l}/`);
  const navItems = [['how', 'nav.how'], ['watch', 'nav.watch'], ['private', 'nav.private'], ['extension', 'nav.extension'], ['faq', 'nav.faq']];
  const nav = navItems.map(([id, k]) => `<li><a href="${home}#${id}">${t(k)}</a></li>`).join('');
  return `<a class="pp-skip" href="#main">${t('skip')}</a>
<header class="pp-top" v-data="{ nav: false }" @keydown.escape="nav = false">
<div class="pp-wrap pp-top-in">
<a class="pp-brand" href="${home}" aria-label="${esc(t('brand.home'))}"><img src="${base}favicon.svg" width="34" height="34" alt=""><span class="pp-neon">popcornpals</span></a>
<nav class="pp-nav" :class="{ 'is-open': nav }" id="pp-nav" aria-label="${esc(t('nav.label'))}"><ul>${nav}</ul></nav>
<div class="pp-tools">
<div class="pp-lang" v-data="{ open: false }" @keydown.escape="open = false; $refs.langBtn.focus()" @click.outside="open = false">
<button type="button" class="pp-tool" v-ref="langBtn" aria-haspopup="true" :aria-expanded="open ? 'true' : 'false'" aria-controls="pp-lang-list" @click="open = !open" aria-label="${esc(t('lang.current', { lang: NAMES[lang] }))}">${ic('globe')}<span class="pp-lang-code">${lang.toUpperCase()}</span>${ic('chevron', 'pp-chev')}</button>
<ul class="pp-lang-list" id="pp-lang-list" v-show="open" v-cloak>
${LANGS.map((l) => `<li><a href="${link(l)}" lang="${HTML_LANG[l]}" hreflang="${HTML_LANG[l]}" data-lang="${l}"${l === lang ? ' aria-current="page"' : ''}>${ic('check', 'pp-tick')}${NAMES[l]}</a></li>`).join('')}
</ul>
</div>
<button type="button" class="pp-tool" v-theme-toggle aria-label="${esc(t('theme.label'))}" title="${esc(t('theme.label'))}">${ic('moon', 'pp-ti-dark')}${ic('sun', 'pp-ti-light')}</button>
<a class="pp-btn pp-btn-main pp-btn-sm pp-top-cta" href="${base}app/" data-honk>${t('cta.start')}</a>
<button type="button" class="pp-tool pp-burger" aria-controls="pp-nav" :aria-expanded="nav ? 'true' : 'false'" @click="nav = !nav" aria-label="${esc(t('nav.label'))}"><span></span><span></span><span></span></button>
</div>
</div>
</header>`;
}

function footer({ t, base, home }) {
  const more = [
    ['Monsoon', 'https://github.com/kwy404/monsoon', 'foot.m.monsoon'],
    ['Voodoo.js', 'https://github.com/kwy404/Voodoo.js', 'foot.m.voodoo'],
    ['glyphfox', 'https://github.com/kwy404/glyphfox', 'foot.m.glyphfox'],
    ['filefinch', 'https://kwy404.github.io/filefinch/', 'foot.m.filefinch'],
    ['howlden', 'https://kwy404.github.io/howlden/', 'foot.m.howlden'],
    ['installkite', 'https://kwy404.github.io/installkite/', 'foot.m.installkite'],
    ['kastor', 'https://kwy404.github.io/kastor/', 'foot.m.kastor'],
  ];
  return `<footer class="pp-foot">
<div class="pp-wrap pp-foot-in">
<div class="pp-foot-brand">
<a class="pp-brand" href="${home}"><img src="${base}favicon.svg" width="34" height="34" alt=""><span class="pp-neon">popcornpals</span></a>
<p>${t('foot.about')}</p>
<p>${t('foot.made')} <a class="pp-foot-ic" href="https://github.com/kwy404" rel="me noopener" aria-label="GitHub">${ic('github')}</a><a class="pp-foot-ic" href="https://www.linkedin.com/in/alexandre-silva-173687256/" rel="me noopener" aria-label="LinkedIn">${ic('linkedin')}</a></p>
<p class="pp-built">${t('foot.built')}</p>
</div>
<div class="pp-foot-col">
<h2 class="pp-foot-h">${t('foot.product')}</h2>
<ul><li><a href="${base}app/">${t('foot.app')}</a></li><li><a href="${home}#extension">${t('foot.ext')}</a></li><li><a href="https://github.com/kwy404/popcornpals" rel="noopener">${t('foot.source')}</a></li><li><a href="https://github.com/kwy404/popcornpals/blob/main/CHANGELOG.md" rel="noopener">${t('foot.changelog')}</a></li></ul>
</div>
<div class="pp-foot-col pp-foot-more">
<h2 class="pp-foot-h">${t('foot.more')}</h2>
<ul>${more.map(([n, u, k]) => `<li><a href="${u}" rel="noopener">${n}</a><small>${t(k)}</small></li>`).join('')}</ul>
</div>
</div>
<div class="pp-wrap pp-foot-legal"><p>${t('foot.legal')}</p><a href="#main" class="pp-foot-top">${t('foot.top')}</a></div>
</footer>`;
}

function sectionHead({ eyebrow, title, id, lede = '' }) {
  return `<header class="pp-head"><p class="pp-eyebrow pp-neon">${eyebrow}</p><h2 id="${id}">${title}</h2>${lede ? `<p class="pp-lede">${lede}</p>` : ''}</header>`;
}

function home(lang) {
  const t = translator(lang);
  const base = lang === 'en' ? '' : '../';
  const home = './';
  const invite = ['dream', 'foot', 'word', 'divide', 'drastic', 'about'];
  const check = ['velvet', 'orbit', 'lemon', 'harbor', 'pilot', 'cherry'];
  const words = (list) => list.map((w, i) => `<li><span>${i + 1}</span>${w}</li>`).join('');
  const faqs = [1, 2, 3, 4, 5, 6, 7, 8];
  const jsonld = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: 'popcornpals',
      description: t('meta.description'),
      url: pageUrl(lang),
      codeRepository: 'https://github.com/kwy404/popcornpals',
      programmingLanguage: 'JavaScript',
      license: 'https://opensource.org/licenses/MIT',
      author: { '@type': 'Person', name: 'Alexandre Kohler', url: 'https://github.com/kwy404' },
      inLanguage: HTML_LANG[lang],
      image: `${SITE}og${lang === 'en' ? '' : `-${lang}`}.png`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'popcornpals',
      url: `${SITE}app/`,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any (web browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: HTML_LANG[lang],
      mainEntity: faqs.map((n) => ({ '@type': 'Question', name: plain(t(`faq.q${n}`)), acceptedAnswer: { '@type': 'Answer', text: plain(t(`faq.a${n}`)) } })),
    },
  ];
  const shot = (n, altKey) => `<img class="pp-art-dark" src="${base}assets/site/install-${n}-dark.svg" width="560" height="340" alt="${esc(t(altKey))}" loading="lazy" decoding="async"><img class="pp-art-light" src="${base}assets/site/install-${n}.svg" width="560" height="340" alt="${esc(t(altKey))}" loading="lazy" decoding="async">`;
  const reacts = ['popcorn', 'heart', 'laugh', 'wow', 'clap'];
  const body = `<body class="pp-site pp-lang-${lang}">
<svg class="pp-sprite" aria-hidden="true" focusable="false">${glyphSymbols()}</svg>
${topBar({ lang, t, base, home })}
<main id="main">
<section class="pp-hero" aria-labelledby="hero-h">
<div class="pp-sky">${sky()}</div>
<div class="pp-beam" aria-hidden="true"></div>
<div class="pp-wrap pp-hero-in">
<div class="pp-screen-frame">
<div class="pp-screen">
<p class="pp-eyebrow pp-neon pp-on-screen">${t('hero.eyebrow')}</p>
<h1 id="hero-h"><span class="pp-h1a">${t('hero.title1')}</span> <span class="pp-h1b">${t('hero.title2')}</span></h1>
<p class="pp-lede">${t('hero.lede')}</p>
<div class="pp-actions"><a class="pp-btn pp-btn-main pp-btn-lg" href="${base}app/" data-honk>${ic('play')}${t('cta.start')}</a><a class="pp-btn pp-btn-ghost pp-btn-lg" href="#how">${t('cta.how')}</a></div>
<ul class="pp-facts" aria-label="${esc(t('hero.factsLabel'))}"><li>${ic('users')}${t('hero.fact1')}</li><li>${ic('ticket')}${t('hero.fact2')}</li><li>${ic('sync')}${t('hero.fact3')}</li><li>${ic('heart')}${t('hero.fact4')}</li></ul>
</div>
${scaffold()}
</div>
</div>
<div class="pp-lot" role="img" aria-label="${esc(t('hero.artLabel'))}">${lot()}</div>
</section>

<section class="pp-sec pp-how" id="how" aria-labelledby="how-h">
<div class="pp-wrap">
${sectionHead({ eyebrow: t('how.eyebrow'), title: t('how.title'), id: 'how-h', lede: t('how.lede') })}
<ol class="pp-road">
${[[1, boothArt()], [2, phoneArt()], [3, parkedArt()]].map(([n, art]) => `<li class="pp-stop pp-reveal"><div class="pp-stop-art">${art}</div><p class="pp-stop-no">${t('how.stop', { n })}</p><h3>${t(`how.s${n}.title`)}</h3><p>${t(`how.s${n}.text`)}</p></li>`).join('\n')}
</ol>
</div>
</section>

<section class="pp-sec pp-ticket-sec" id="ticket" aria-labelledby="ticket-h" v-data="{ side: 'invite' }">
<div class="pp-wrap pp-ticket-grid">
<div class="pp-ticket-copy">
${sectionHead({ eyebrow: t('ticket.eyebrow'), title: t('ticket.title'), id: 'ticket-h', lede: t('ticket.lede') })}
<div class="pp-seg" role="group" aria-label="${esc(t('ticket.tabsLabel'))}">
<button type="button" class="pp-seg-btn" :class="{ 'is-on': side === 'invite' }" :aria-pressed="side === 'invite' ? 'true' : 'false'" @click="side = 'invite'">${t('ticket.tabInvite')}</button>
<button type="button" class="pp-seg-btn" :class="{ 'is-on': side === 'check' }" :aria-pressed="side === 'check' ? 'true' : 'false'" @click="side = 'check'">${t('ticket.tabCheck')}</button>
</div>
<dl class="pp-stub"><div><dt>${t('ticket.room')}</dt><dd>${t('ticket.roomV')}</dd></div><div><dt>${t('ticket.valid')}</dt><dd>${t('ticket.validV')}</dd></div><div><dt>${t('ticket.link')}</dt><dd><code>#join=</code></dd></div></dl>
<p class="pp-small">${t('ticket.note')}</p>
</div>
<div class="pp-mirror-wrap">
<div class="pp-mirror" aria-hidden="true"><span></span></div>
<div class="pp-tag-swing">
<div class="pp-tag" :class="{ 'is-check': side === 'check' }">
<div class="pp-tag-face pp-tag-front" :aria-hidden="side === 'check' ? 'true' : 'false'">
<p class="pp-tag-kicker">${t('ticket.kicker')}</p><p class="pp-tag-title pp-neon">popcornpals</p>
<ol class="pp-words" aria-label="${esc(t('ticket.inviteLabel'))}">${words(invite)}</ol>
<p class="pp-tag-cap">${t('ticket.capInvite')}</p>
</div>
<div class="pp-tag-face pp-tag-back" :aria-hidden="side === 'check' ? 'false' : 'true'">
<p class="pp-tag-kicker">${t('ticket.tabCheck')}</p><p class="pp-tag-title pp-neon">popcornpals</p>
<ol class="pp-words" aria-label="${esc(t('ticket.checkLabel'))}">${words(check)}</ol>
<p class="pp-tag-cap">${t('ticket.capCheck')}</p>
</div>
</div>
</div>
</div>
</div>
</section>

<section class="pp-sec pp-marquee-sec" id="watch" aria-labelledby="watch-h">
<div class="pp-wrap">
<div class="pp-marquee">
<div class="pp-marquee-top"><p class="pp-neon pp-now">${t('watch.eyebrow')}</p><h2 id="watch-h">${t('watch.title')}</h2></div>
<ol class="pp-bill">
<li class="pp-feature pp-reveal"><span class="pp-tile pp-tile-cherry">${ic('play')}</span><h3>${t('watch.yt.title')}</h3><p>${t('watch.yt.text')}</p></li>
<li class="pp-feature pp-reveal"><span class="pp-tile pp-tile-teal">${ic('file')}</span><h3>${t('watch.file.title')}</h3><p>${t('watch.file.text')}</p><ul class="pp-ticks"><li>${t('watch.file.best')}</li><li>${t('watch.file.subs')}</li></ul></li>
<li class="pp-feature pp-reveal"><span class="pp-tile pp-tile-butter">${ic('screen')}</span><h3>${t('watch.screen.title')}</h3><p>${t('watch.screen.text')}</p><div class="pp-feature-art"><img class="pp-art-dark" src="${base}assets/illustrations/black-screen-dark.svg" width="800" height="560" alt="${esc(t('watch.blackAlt'))}" loading="lazy" decoding="async"><img class="pp-art-light" src="${base}assets/illustrations/black-screen.svg" width="800" height="560" alt="${esc(t('watch.blackAlt'))}" loading="lazy" decoding="async"></div><p class="pp-note">${ic('info')}<span>${t('watch.screen.note')}</span></p></li>
<li class="pp-feature pp-reveal"><span class="pp-tile pp-tile-navy">${ic('puzzle')}</span><h3>${t('watch.ext.title')}</h3><p>${t('watch.ext.text')}</p><p class="pp-note">${ic('info')}<span>${t('watch.ext.note')}</span></p><a class="pp-arrow-link" href="#extension">${t('watch.ext.link')}${ic('arrow')}</a></li>
</ol>
</div>
<div class="pp-marquee-legs" aria-hidden="true"><span></span><span></span></div>
</div>
</section>

<section class="pp-sec pp-board-sec" id="together" aria-labelledby="together-h">
<div class="pp-wrap">
<div class="pp-board">
${sectionHead({ eyebrow: t('together.eyebrow'), title: t('together.title'), id: 'together-h', lede: t('together.lede') })}
<ul class="pp-menu">
<li class="pp-item pp-reveal"><div class="pp-item-art">${speakerArt()}</div><div><h3>${t('together.voice.title')}</h3><p>${t('together.voice.text')}</p></div></li>
<li class="pp-item pp-reveal"><div class="pp-item-art pp-mock-chat" aria-hidden="true"><p class="pp-bubble"><b>Pip</b>${t('together.chat.m1')}</p><p class="pp-bubble pp-bubble-me"><b>Rocco</b>${t('together.chat.m2')} <span class="pp-stamp">1:24:07</span></p></div><div><h3>${t('together.chat.title')}</h3><p>${t('together.chat.text')}</p></div></li>
<li class="pp-item pp-reveal"><div class="pp-item-art pp-mock-react" aria-hidden="true">${reacts.map((r, i) => `<img class="pp-fly" style="--i:${i}" src="${base}assets/icons/reactions/react-${r}.svg" width="26" height="26" alt="">`).join('')}</div><div><h3>${t('together.react.title')}</h3><p>${t('together.react.text')}</p></div></li>
<li class="pp-item pp-reveal"><div class="pp-item-art pp-mock-cams" aria-hidden="true"><span class="pp-cam-screen"></span><span class="pp-cam"></span><span class="pp-cam"></span><span class="pp-cam pp-cam-off"></span></div><div><h3>${t('together.cams.title')}</h3><p>${t('together.cams.text')}</p></div></li>
<li class="pp-item pp-item-wide pp-reveal"><div class="pp-item-art pp-mock-menu" aria-hidden="true"><span></span><span></span><span></span><span></span></div><div><h3>${t('together.menu.title')}</h3><p>${t('together.menu.text')}</p></div></li>
</ul>
<h3 class="pp-also">${t('together.also')}</h3>
<ul class="pp-chips">${[['users', 1], ['queue', 2], ['crown', 3], ['globe', 4], ['download', 5], ['moon', 6], ['mic', 7]].map(([i, n]) => `<li>${ic(i)}${t(`together.a${n}`)}</li>`).join('')}</ul>
</div>
</div>
</section>

<section class="pp-sec pp-private" id="private" aria-labelledby="private-h">
<div class="pp-wrap pp-private-grid">
<div class="pp-private-art" role="img" aria-label="${esc(t('private.artLabel'))}">${privacyArt()}</div>
<div>
${sectionHead({ eyebrow: t('private.eyebrow'), title: t('private.title'), id: 'private-h' })}
<ul class="pp-ticks pp-ticks-big">${[1, 2, 3, 4].map((n) => `<li>${t(`private.p${n}`)}</li>`).join('')}</ul>
</div>
</div>
</section>

<section class="pp-sec pp-ext" id="extension" aria-labelledby="ext-h">
<div class="pp-wrap">
<div class="pp-boxoffice">
<div class="pp-boxoffice-roof" aria-hidden="true"></div>
<div class="pp-boxoffice-in">
${sectionHead({ eyebrow: t('ext.eyebrow'), title: t('ext.title'), id: 'ext-h', lede: t('ext.lede') })}
<div class="pp-window">
<a class="pp-btn pp-btn-main pp-btn-lg" href="${base}extension/${ext.file}" download>${ic('download')}${t('ext.download')}</a>
<p class="pp-ext-meta">${t('ext.version')} <span>${ext.version}</span><span class="pp-dot" aria-hidden="true"></span><span>${extKb}</span><span class="pp-dot" aria-hidden="true"></span>${t('ext.zip')}</p>
<div class="pp-hash"><span class="pp-hash-label">SHA-256</span><code id="ext-sha">${ext.sha256}</code><button type="button" class="pp-hash-copy" v-copy-from="#ext-sha" aria-label="${esc(t('ext.copyLabel'))}" data-copied="${esc(t('ext.copied'))}">${ic('copy')}<span class="pp-copy-text">${t('ext.copy')}</span></button></div>
<p class="pp-small">${t('ext.support')}</p>
</div>
</div>
</div>
<h3 class="pp-steps-h">${t('ext.stepsTitle')}</h3>
<div class="pp-highway">
<ol class="pp-signs">
${[[1, 'archive'], [2, 'toggle'], [3, 'folder']].map(([n, i]) => `<li class="pp-sign pp-reveal" style="--n:${n}"><div class="pp-sign-board"><p class="pp-sign-no">${ic(i)}${t('ext.step', { n })}</p><h4>${t(`ext.s${n}.title`)}</h4><p>${t(`ext.s${n}.text`)}</p></div><div class="pp-sign-posts" aria-hidden="true"><span></span><span></span></div><div class="pp-shot">${shot(n, `ext.s${n}.alt`)}</div></li>`).join('\n')}
</ol>
<div class="pp-road-line" aria-hidden="true"><span class="pp-driver">${ic('car')}</span></div>
</div>
<div class="pp-then">
<div class="pp-shot pp-shot-wide">${shot(4, 'ext.thenAlt')}</div>
<div><h3 class="pp-steps-h">${t('ext.thenTitle')}</h3><ol class="pp-then-list"><li>${t('ext.then1')}</li><li>${t('ext.then2')}</li><li>${t('ext.then3')}</li></ol></div>
</div>
</div>
</section>

<section class="pp-sec pp-faq" id="faq" aria-labelledby="faq-h">
<div class="pp-wrap pp-faq-grid">
<div class="pp-faq-side">
${sectionHead({ eyebrow: t('faq.eyebrow'), title: t('faq.title'), id: 'faq-h' })}
<div class="pp-leader" aria-hidden="true"><span class="pp-leader-sweep"></span><span class="pp-leader-no">5</span></div>
</div>
<div class="pp-qa">
${faqs.map((n) => `<details class="pp-q"><summary><span>${t(`faq.q${n}`)}</span>${ic('chevron', 'pp-chev')}</summary><div class="pp-a"><p>${t(`faq.a${n}`)}</p></div></details>`).join('\n')}
</div>
</div>
</section>

<section class="pp-final" aria-labelledby="final-h">
<div class="pp-sky">${sky()}</div>
<div class="pp-wrap pp-final-in">
<div class="pp-final-copy"><h2 id="final-h">${t('final.title')}</h2><p>${t('final.text')}</p><a class="pp-btn pp-btn-main pp-btn-lg" href="${base}app/" data-honk>${ic('play')}${t('cta.start')}</a></div>
<div class="pp-final-art">${finaleArt()}</div>
</div>
</section>
</main>
${footer({ t, base, home })}
</body>
</html>
`;
  return `${head({ lang, t, base, title: t('meta.title'), description: t('meta.description'), canonical: pageUrl(lang), alternates: true, ogImage: `${SITE}og${lang === 'en' ? '' : `-${lang}`}.png`, jsonld })}\n${body}`;
}

function notFound() {
  const t = translator('en');
  const base = '/popcornpals/';
  return `${head({ lang: 'en', t, base, title: t('nf.title'), description: t('meta.description'), canonical: SITE, ogImage: `${SITE}og.png`, noindex: true })}
<body class="pp-site pp-lost">
<svg class="pp-sprite" aria-hidden="true" focusable="false">${glyphSymbols()}</svg>
${topBar({ lang: 'en', t, base, home: base })}
<main id="main" class="pp-lost-main">
<div class="pp-sky">${sky()}</div>
<div class="pp-wrap pp-lost-in">
<div><p class="pp-eyebrow pp-neon">${t('nf.eyebrow')}</p><h1>${t('nf.h1')}</h1><p class="pp-lede">${t('nf.text')}</p>
<div class="pp-actions"><a class="pp-btn pp-btn-main pp-btn-lg" href="${base}">${t('nf.home')}</a><a class="pp-btn pp-btn-ghost pp-btn-lg" href="${base}app/">${t('nf.app')}</a></div></div>
<div class="pp-lost-art">${closedArt()}</div>
</div>
</main>
${footer({ t, base, home: base })}
</body>
</html>
`;
}

function sitemap() {
  const alts = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${pageUrl(l)}"/>`).join('\n');
  const urls = LANGS.map((l) => `  <url>\n    <loc>${pageUrl(l)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}"/>\n  </url>`);
  urls.push(`  <url>\n    <loc>${SITE}app/</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

// Hyphenated words ("drive-in", "re-streams") must never break at the hyphen,
// so text between tags gets a non-breaking hyphen (U+2011). Code, scripts,
// styles and attributes keep the plain one.
function keepHyphens(html) {
  let skip = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        const m = /^<(\/?)(code|script|style|textarea)\b/i.exec(part);
        if (m) skip += m[1] ? -1 : 1;
        return part;
      }
      return skip > 0 ? part : part.replace(/(\p{L})-(?=\p{L})/gu, '$1‑');
    })
    .join('');
}

export function buildAll() {
  const out = {};
  for (const l of LANGS) out[l === 'en' ? 'docs/index.html' : `docs/${l}/index.html`] = keepHyphens(home(l));
  out['docs/404.html'] = keepHyphens(notFound());
  out['docs/sitemap.xml'] = sitemap();
  out['docs/robots.txt'] = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`;
  return out;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const check = process.argv.includes('--check');
  const stale = [];
  for (const [rel, text] of Object.entries(buildAll())) {
    const file = join(root, rel);
    if (check) {
      if (!existsSync(file) || readFileSync(file, 'utf8') !== text) stale.push(rel);
      continue;
    }
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
    console.log(`wrote ${rel}`);
  }
  if (stale.length) {
    console.error(`out of date, run npm run site:\n${stale.join('\n')}`);
    process.exit(1);
  }
  if (check) console.log(`site pages up to date (glyphfox ${GLYPHFOX_VERSION})`);
}
