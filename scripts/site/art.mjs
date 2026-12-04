// Hand drawn SVG art of the drive-in, inlined into the pages. Every color is a
// CSS custom property (see docs/site/site.css), so one drawing follows the
// light and the dark theme. All art is decorative: the text next to it says
// the same thing, so each SVG is aria-hidden unless a label is passed.

/** A tiny seeded random, so the stars land in the same place on every build. */
function rand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const r1 = (n) => Math.round(n * 10) / 10;

/** Rocco's face (a raccoon), centered on 0,0, about 140 wide. `kind` "pip" is lighter with a bow. */
export function face(x, y, s, kind = 'rocco') {
  const pip = kind === 'pip';
  const ear = '<ellipse cx="-38" cy="-40" rx="16" ry="20" transform="rotate(-22 -38 -40)" fill="var(--a-fur)"/><ellipse cx="-37" cy="-38" rx="8.5" ry="12" transform="rotate(-22 -37 -38)" fill="var(--a-mask)"/>';
  return `<g transform="translate(${x} ${y}) scale(${s})">
<g>${ear}</g><g transform="scale(-1 1)">${ear}</g>
<path d="M-56 0C-58-30-32-48 0-48S58-30 56 0C57 8 63 14 70 18 56 26 44 42 0 46-44 42-56 26-70 18-63 14-57 8-56 0Z" fill="var(--a-fur)"/>
<path d="M-56 0C-58-30-32-48 0-48S58-30 56 0C40-28 20-38 0-38S-40-28-56 0Z" fill="var(--a-fur-hi)" opacity=".55"/>
<path d="M-57 5C-40 11-20 14 0 14S40 11 57 5C58 11 63 15 70 18 56 26 44 42 0 46-44 42-56 26-70 18-63 15-58 11-57 5Z" fill="var(--a-fur-l)"/>
<ellipse cx="-25" cy="-19" rx="15" ry="6" transform="rotate(-10 -25 -19)" fill="var(--a-fur-l)"/><ellipse cx="25" cy="-19" rx="15" ry="6" transform="rotate(10 25 -19)" fill="var(--a-fur-l)"/>
<path d="M-5-47C-4-32-3-18 0-9 3-18 4-32 5-47Z" fill="var(--a-fur-d)"/>
<path d="M-53-2C-51-16-37-22-21-16-11-12-5-8 0-8S11-12 21-16C37-22 51-16 53-2 51 10 38 18 24 16 14 14 8 8 0 10-8 8-14 14-24 16-38 18-51 10-53-2Z" fill="var(--a-mask)"/>
<circle cx="-24" cy="-2" r="7" fill="#2e2c33"/><circle cx="-24" cy="-2" r="5" fill="#0a0a0b"/><circle cx="-22" cy="-4.5" r="1.9" fill="#f4ecdc"/>
<circle cx="24" cy="-2" r="7" fill="#2e2c33"/><circle cx="24" cy="-2" r="5" fill="#0a0a0b"/><circle cx="26" cy="-4.5" r="1.9" fill="#f4ecdc"/>
<path d="M-9 17C-9 12 9 12 9 17S3 25 0 25-9 22-9 17Z" fill="var(--a-mask)"/>
<path d="M0 25V29M-7 31C-4 34-2 33 0 29 2 33 4 34 7 31" fill="none" stroke="var(--a-mask)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
${pip ? '<g transform="translate(30 -44) rotate(18)"><path d="M0 0L-16-9Q-19 0-16 9ZM0 0L16-9Q19 0 16 9Z" fill="var(--a-cherry)"/><circle r="4.5" fill="var(--a-cherry-d)"/></g>' : ''}
</g>`;
}

/** The striped popcorn bucket, base centered on x,y. */
export function bucket(x, y, s = 1, pop = false) {
  const kernels = [[-12, -30], [-3, -36], [7, -32], [14, -27], [-15, -25], [2, -28], [-7, -27]];
  return `<g transform="translate(${x} ${y}) scale(${s})">
${kernels.map(([kx, ky], i) => `<circle cx="${kx}" cy="${ky}" r="${6 - (i % 3)}" fill="var(--a-corn)"/><circle cx="${kx - 1.5}" cy="${ky - 1.5}" r="2" fill="var(--a-corn-hi)"/>`).join('')}
${pop ? '<g class="pp-pop"><circle cx="0" cy="-34" r="4" fill="var(--a-corn)"/><circle cx="-1" cy="-35" r="1.6" fill="var(--a-corn-hi)"/></g><g class="pp-pop pp-pop-2"><circle cx="6" cy="-32" r="3.4" fill="var(--a-corn)"/></g>' : ''}
<path d="M-18-24L-13 0H13L18-24Z" fill="var(--a-cream)"/>
<path d="M-11.5-24L-8.7 0H-4.3L-5.8-24ZM0-24V0H4.3L5.8-24Z" fill="var(--a-cherry)"/>
<path d="M13.7-24L12.9-20 8.7 0H13L18-24Z" fill="var(--a-cherry)"/>
<path d="M-19-26H19V-22H-19Z" fill="var(--a-cream)" opacity=".9"/>
</g>`;
}

/** A car seen from behind, as you see the cars in front of you at a drive-in. */
function carRear(x, y, s, paint, people = 1, idx = 0) {
  const heads = people === 2 ? [-24, 24] : [12];
  return `<g class="pp-car" style="--i:${idx}" transform="translate(${x} ${y}) scale(${s})">
<path class="pp-beam-car" d="M-92-40L-150-170H-30L-60-40ZM60-40L30-170H150L92-40Z" fill="var(--a-headbeam)"/>
<ellipse cx="0" cy="52" rx="112" ry="9" fill="var(--a-shadow)"/>
<rect x="-84" y="34" width="34" height="18" rx="5" fill="var(--a-tire)"/><rect x="50" y="34" width="34" height="18" rx="5" fill="var(--a-tire)"/>
<path d="M-104 36V2Q-104-12-90-15L-62-18Q-52-54-12-56H12Q52-54 62-18L90-15Q104-12 104 2V36Q104 44 96 44H-96Q-104 44-104 36Z" fill="${paint}"/>
<path d="M-104 2Q-104-12-90-15L-62-18Q-52-54-12-56H12Q52-54 62-18L90-15Q104-12 104 2V8H-104Z" fill="#fff" opacity=".12"/>
<path d="M-104 4L-99-34-86-16ZM104 4L99-34 86-16Z" fill="${paint}"/>
<path d="M-54-20Q-45-47-11-49H11Q45-47 54-20Z" fill="var(--a-glass)"/>
${heads.map((hx) => `<g fill="var(--a-silhouette)"><circle cx="${hx}" cy="-28" r="11"/><path d="M${hx - 10}-35l-3-9 9 4ZM${hx + 10}-35l3-9-9 4Z"/><path d="M${hx - 17}-20Q${hx}-24 ${hx + 17}-20V-19H${hx - 17}Z"/></g>`).join('')}
<path d="M-50-22Q-40-44-12-46" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle class="pp-tail" cx="-84" cy="10" r="8"/><circle class="pp-tail" cx="84" cy="10" r="8"/>
<circle cx="-84" cy="10" r="3.5" fill="#fff" opacity=".55"/><circle cx="84" cy="10" r="3.5" fill="#fff" opacity=".55"/>
<rect x="-18" y="8" width="36" height="17" rx="3" fill="var(--a-plate)"/><path d="M-11 17H11" stroke="var(--a-plate-ink)" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>
<rect x="-110" y="30" width="220" height="11" rx="5.5" fill="var(--a-chrome)"/><rect x="-104" y="31.5" width="208" height="3" rx="1.5" fill="#fff" opacity=".6"/>
</g>`;
}

/** A speaker post with two window speakers. */
function post(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-64" width="6" height="66" rx="2" fill="var(--a-post)"/><rect x="-16" y="-76" width="14" height="18" rx="3" fill="var(--a-speaker)"/><rect x="2" y="-76" width="14" height="18" rx="3" fill="var(--a-speaker)"/><path d="M-13-71h8M-13-67h8M-13-63h8M5-71h8M5-67h8M5-63h8" stroke="var(--a-post)" stroke-width="1.5"/><ellipse cx="0" cy="3" rx="10" ry="3" fill="var(--a-shadow)"/></g>`;
}

/** Rocco and Pip in the turquoise convertible. Pip has turned round with the popcorn. */
export function convertible(x, y, s = 1) {
  return `<g class="pp-car pp-vert" style="--i:2" transform="translate(${x} ${y}) scale(${s})">
<path class="pp-beam-car" d="M-100-30L-170-190H-40L-66-30ZM66-30L40-190H170L100-30Z" fill="var(--a-headbeam)"/>
<ellipse cx="0" cy="56" rx="130" ry="10" fill="var(--a-shadow)"/>
<rect x="-96" y="36" width="38" height="20" rx="6" fill="var(--a-tire)"/><rect x="58" y="36" width="38" height="20" rx="6" fill="var(--a-tire)"/>
<path d="M-70-8Q-70-44-44-46H-12Q-6-46-6-40V-8ZM6-8V-40Q6-46 12-46H44Q70-44 70-8Z" fill="var(--a-seat)"/>
<path d="M-62-12Q-62-38-42-40H-14V-12ZM14-12V-40H42Q62-38 62-12Z" fill="var(--a-seat-d)"/>
<g transform="translate(-36 -46)"><ellipse cx="-20" cy="-22" rx="9" ry="12" transform="rotate(-22 -20 -22)" fill="var(--a-fur-d)"/><ellipse cx="20" cy="-22" rx="9" ry="12" transform="rotate(22 20 -22)" fill="var(--a-fur-d)"/><ellipse cx="0" cy="0" rx="31" ry="27" fill="var(--a-fur)"/><path d="M-26-10Q0-30 26-10" stroke="var(--a-fur-hi)" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><path d="M-4-26Q0-6 0 22M4-26Q0-6 0 22" stroke="var(--a-fur-d)" stroke-width="3" fill="none"/></g>
${face(40, -52, 0.4, 'pip')}
<g transform="translate(66 -40) rotate(-6)"><ellipse cx="-4" cy="-6" rx="7" ry="5" fill="var(--a-fur)"/>${bucket(0, 0, 0.9, true)}<ellipse cx="9" cy="-9" rx="6" ry="4.5" fill="var(--a-fur)"/></g>
<path d="M-118 40V0Q-118-16-102-18L-74-20Q-72-8-62-8H62Q72-8 74-20L102-18Q118-16 118 0V40Q118 48 110 48H-110Q-118 48-118 40Z" fill="var(--a-vert)"/>
<path d="M-118 2Q-118-16-102-18L-74-20Q-72-8-62-8H62Q72-8 74-20L102-18Q118-16 118 0V8H-118Z" fill="#fff" opacity=".16"/>
<path d="M-118 6L-112-36-96-17ZM118 6L112-36 96-17Z" fill="var(--a-vert)"/>
<path d="M-112-34L-104-19" stroke="#fff" stroke-opacity=".4" stroke-width="2.5" stroke-linecap="round"/>
<path d="M-108 18H108" stroke="var(--a-chrome)" stroke-width="3" stroke-linecap="round"/>
<path class="pp-tailfur" d="M-50-6C-56 6-46 18-60 30-68 37-74 32-72 26" stroke="var(--a-fur-l)" stroke-width="15" fill="none" stroke-linecap="round"/>
<path d="M-50-6C-56 6-46 18-60 30-68 37-74 32-72 26" stroke="var(--a-mask)" stroke-width="15.5" fill="none" stroke-dasharray="7 8" stroke-dashoffset="2"/>
<circle class="pp-tail" cx="-96" cy="12" r="9"/><circle class="pp-tail" cx="96" cy="12" r="9"/>
<circle cx="-96" cy="12" r="4" fill="#fff" opacity=".55"/><circle cx="96" cy="12" r="4" fill="#fff" opacity=".55"/>
<rect x="-22" y="14" width="44" height="18" rx="3" fill="var(--a-plate)"/><text x="0" y="28" text-anchor="middle" class="pp-plate">PIP 2</text>
<rect x="-126" y="34" width="252" height="12" rx="6" fill="var(--a-chrome)"/><rect x="-118" y="35.5" width="236" height="3" rx="1.5" fill="#fff" opacity=".6"/>
</g>`;
}

/** The lot under the screen: hills, the snack bar with its projector, cars and speaker posts. viewBox 1440 x 320. */
export function lot() {
  const cars = [
    [150, 214, 0.78, 'var(--car1)', 2],
    [430, 222, 0.86, 'var(--car2)', 1],
    [1010, 222, 0.86, 'var(--car3)', 2],
    [1290, 214, 0.78, 'var(--car4)', 1],
  ];
  return `<svg class="pp-lot-art" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="g-asphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--a-asphalt1)"/><stop offset="1" stop-color="var(--a-asphalt2)"/></linearGradient>
<radialGradient id="g-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="var(--a-glow)" stop-opacity=".9"/><stop offset="1" stop-color="var(--a-glow)" stop-opacity="0"/></radialGradient>
</defs>
<path d="M0 118Q120 86 260 104T540 96 820 108 1100 92 1440 104V320H0Z" fill="var(--a-hill2)"/>
<path d="M0 130Q160 108 330 124T690 118 1010 128 1440 116V320H0Z" fill="var(--a-hill)"/>
${Array.from({ length: 28 }, (_, i) => { const tx = 20 + i * 52 + (i % 3) * 7; const th = 16 + ((i * 7) % 11); return `<path d="M${tx} ${134 - th}l-7 ${th}h14z" fill="var(--a-tree)"/>`; }).join('')}
<rect y="138" width="1440" height="182" fill="url(#g-asphalt)"/>
<path d="M0 176H1440M0 268H1440" stroke="var(--a-line)" stroke-width="2" stroke-dasharray="26 18"/>
<g transform="translate(1188 66)">
<rect x="0" y="40" width="226" height="82" rx="4" fill="var(--a-booth)"/>
<path d="M-12 40H238L226 24H0Z" fill="var(--a-booth2)"/>
<rect x="22" y="62" width="58" height="34" rx="4" fill="var(--a-window)"/><rect x="100" y="62" width="58" height="34" rx="4" fill="var(--a-window)"/>
<circle cx="190" cy="70" r="26" fill="url(#g-glow)"/><circle cx="190" cy="70" r="9" fill="var(--a-lamp)"/>
<path d="M10 40V18H140V40" fill="none"/>
<rect x="20" y="-6" width="128" height="30" rx="15" fill="var(--a-sign)"/>
<text x="84" y="16" text-anchor="middle" class="pp-neon-svg">Snack bar</text>
<rect x="0" y="118" width="226" height="6" fill="var(--a-booth2)"/>
</g>
${[290, 570, 870, 1150].map((px) => post(px, 214, 1)).join('')}
${cars.map(([cx, cy, cs, paint, ppl], i) => carRear(cx, cy, cs, paint, ppl, i < 2 ? i : i + 1)).join('')}
${convertible(720, 252, 1.08)}
</svg>`;
}

/** The sky behind the screen: stars and a moon at night, a sun and clouds by day. */
export function sky() {
  const r = rand(404);
  const stars = Array.from({ length: 70 }, () => {
    const x = r1(r() * 1440);
    const y = r1(r() * 420);
    const big = r() > 0.85;
    return `<circle class="pp-star${big ? ' pp-star-big' : ''}" style="--d:${r1(r() * 4)}s" cx="${x}" cy="${y}" r="${big ? 1.8 : 1}"/>`;
  }).join('');
  return `<svg class="pp-sky-art" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
<g class="pp-night">${stars}<circle cx="1260" cy="96" r="34" fill="var(--a-moon)"/><circle cx="1274" cy="86" r="30" fill="var(--a-sky1)"/></g>
<g class="pp-day"><circle cx="1230" cy="120" r="54" fill="var(--a-sun)"/>
<g fill="var(--a-cloud)"><path d="M160 150q10-34 46-28 16-26 50-12 30-4 34 26 26 2 26 22H136q-4-14 24-8z"/><path d="M1010 230q8-26 36-22 14-20 40-8 24-2 26 20 20 2 20 16H990q-2-10 20-6z"/></g></g>
</svg>`;
}

/** The lattice scaffold under the big screen. Stretches to the screen width. */
export function scaffold() {
  return `<svg class="pp-scaffold" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
<g stroke="var(--a-scaffold)" stroke-width="4" fill="none" vector-effect="non-scaling-stroke">
<path d="M120 0V70M380 0V70M620 0V70M880 0V70" vector-effect="non-scaling-stroke"/>
<path d="M120 0L380 70M380 0L120 70M620 0L880 70M880 0L620 70M380 0L620 70M620 0L380 70" vector-effect="non-scaling-stroke" stroke-width="2"/>
</g></svg>`;
}

/** Spot art: the ticket booth with Rocco in the window. viewBox 200 150. */
export function boothArt() {
  return `<svg class="pp-spot" viewBox="0 0 200 150" aria-hidden="true" focusable="false">
<ellipse cx="100" cy="140" rx="80" ry="7" fill="var(--a-shadow)"/>
<path d="M44 40H156V140H44Z" fill="var(--a-booth)"/>
<path d="M30 40L100 8 170 40Z" fill="var(--a-cherry)"/><path d="M30 40H170V48H30Z" fill="var(--a-butter)"/>
${[44, 60, 76, 92, 108, 124, 140, 156].map((bx) => `<circle class="pp-bulb" cx="${bx}" cy="44" r="2.6"/>`).join('')}
<rect x="58" y="58" width="84" height="54" rx="8" fill="var(--a-window)"/>
${face(100, 92, 0.4)}
<rect x="58" y="104" width="84" height="8" fill="var(--a-booth2)"/>
<rect x="72" y="118" width="56" height="14" rx="3" fill="var(--a-cream)"/><text x="100" y="129" text-anchor="middle" class="pp-svg-mono">ADMIT 5</text>
</svg>`;
}

/** Spot art: a phone with the six word boxes and a QR code. viewBox 200 150. */
export function phoneArt() {
  const boxes = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${78 + (i % 2) * 24}" y="${30 + Math.floor(i / 2) * 14}" width="20" height="10" rx="2.5" fill="var(--a-cream)"/><path d="M${81 + (i % 2) * 24} ${35 + Math.floor(i / 2) * 14}h${8 + (i % 3) * 3}" stroke="var(--a-ink)" stroke-width="2" stroke-linecap="round"/>`).join('');
  return `<svg class="pp-spot" viewBox="0 0 200 150" aria-hidden="true" focusable="false">
<ellipse cx="100" cy="140" rx="70" ry="7" fill="var(--a-shadow)"/>
<rect x="66" y="10" width="68" height="124" rx="12" fill="var(--a-ink)"/><rect x="71" y="18" width="58" height="108" rx="7" fill="var(--a-vert)"/>
${boxes}
<g transform="translate(86 78)"><rect width="28" height="28" rx="3" fill="var(--a-cream)"/><path d="M4 4h7v7H4zM17 4h7v7h-7zM4 17h7v7H4zM15 15h3v3h-3zM20 19h4v5h-4zM15 21h3v3h-3z" fill="var(--a-ink)"/></g>
<g class="pp-svg-swing" transform="translate(150 40)"><path d="M0-30V-6" stroke="var(--a-ink)" stroke-width="2"/><rect x="-14" y="-6" width="28" height="40" rx="6" fill="var(--a-butter)"/><circle cx="0" cy="1" r="3" fill="var(--a-ink)"/><path d="M-7 12h14M-7 18h10M-7 24h12" stroke="var(--a-ink)" stroke-width="2" stroke-linecap="round"/></g>
<g transform="translate(40 50)"><path d="M-8-14h16a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H-2l-7 6V4h-1a4 4 0 0 1-4-4v-10a4 4 0 0 1 4-4z" fill="var(--a-cream)"/><path d="M-6-6h12M-6-1h8" stroke="var(--a-ink)" stroke-width="2" stroke-linecap="round"/></g>
</svg>`;
}

/** Spot art: two cars parked in front of a small lit screen with a play sign. viewBox 200 150. */
export function parkedArt() {
  return `<svg class="pp-spot" viewBox="0 0 200 150" aria-hidden="true" focusable="false">
<rect x="34" y="12" width="132" height="66" rx="6" fill="var(--a-screen)"/><rect x="34" y="12" width="132" height="66" rx="6" fill="none" stroke="var(--a-ink)" stroke-width="3"/>
<path d="M92 32v26l22-13z" fill="var(--a-cherry)"/>
<path d="M60 78v14M140 78v14" stroke="var(--a-scaffold)" stroke-width="4"/>
${carRear(66, 118, 0.3, 'var(--car1)', 1, 0)}${carRear(134, 118, 0.3, 'var(--a-vert)', 2, 1)}
<path d="M10 140H190" stroke="var(--a-line)" stroke-width="3" stroke-dasharray="12 8"/>
</svg>`;
}

/** Window speaker on its post, for the voice item on the menu board. viewBox 120 90. */
export function speakerArt() {
  return `<svg class="pp-menu-art" viewBox="0 0 120 90" aria-hidden="true" focusable="false">
<rect x="56" y="34" width="8" height="56" fill="var(--b-post)"/>
<rect x="18" y="10" width="40" height="40" rx="8" fill="var(--b-speaker)"/><rect x="62" y="10" width="40" height="40" rx="8" fill="var(--b-speaker)"/>
<g stroke="var(--b-grille)" stroke-width="2.5" stroke-linecap="round"><path d="M26 20h24M26 27h24M26 34h24M26 41h24M70 20h24M70 27h24M70 34h24M70 41h24"/></g>
<g class="pp-waves" stroke="var(--b-teal)" stroke-width="3" fill="none" stroke-linecap="round"><path d="M8 22q-5 8 0 16"/><path d="M112 22q5 8 0 16"/><path d="M2 16q-8 14 0 28"/><path d="M118 16q8 14 0 28"/></g>
</svg>`;
}

/** The privacy picture: three cars linked straight to each other, and a relay tower that only carries a sealed envelope. viewBox 720 400. */
export function privacyArt() {
  const car = (x, y, paint, i) => carRear(x, y, 0.62, paint, 1, i);
  return `<svg class="pp-privacy-art" viewBox="0 0 720 400" aria-hidden="true" focusable="false">
<ellipse cx="360" cy="372" rx="330" ry="18" fill="var(--a-shadow)"/>
<g transform="translate(360 40)">
<path d="M-30 150L0 0 30 150" stroke="var(--a-scaffold)" stroke-width="5" fill="none"/><path d="M-22 110H22M-14 70H14M-6 30H6M-22 110L14 70M-14 70L6 30" stroke="var(--a-scaffold)" stroke-width="2.5"/>
<circle r="7" fill="var(--a-cherry)"/>
<g class="pp-rings" stroke="var(--a-cherry)" fill="none" stroke-width="2.5"><path d="M-22-14a26 26 0 0 0 0 28"/><path d="M22-14a26 26 0 0 1 0 28"/><path d="M-36-24a42 42 0 0 0 0 48"/><path d="M36-24a42 42 0 0 1 0 48"/></g>
<g transform="translate(64 30)"><rect x="-26" y="-17" width="52" height="34" rx="4" fill="var(--a-cream)" stroke="var(--a-ink)" stroke-width="2.5"/><path d="M-26-17L0 4 26-17" fill="none" stroke="var(--a-ink)" stroke-width="2.5"/><circle cy="4" r="7" fill="var(--a-cherry)"/><path d="M-3 4h6" stroke="#fff" stroke-width="2"/></g>
</g>
<g class="pp-links" stroke="var(--a-teal)" stroke-width="4" stroke-linecap="round" fill="none" stroke-dasharray="2 12"><path d="M150 300Q360 240 570 300"/><path d="M160 320Q260 360 360 330"/><path d="M560 320Q460 360 360 330"/></g>
<g stroke="var(--a-teal)" stroke-width="2" fill="none" stroke-dasharray="6 8" opacity=".55"><path d="M150 260L330 200M570 260L390 200M360 290V200"/></g>
${car(130, 296, 'var(--car1)', 0)}${car(590, 296, 'var(--car3)', 1)}${car(360, 336, 'var(--a-vert)', 2)}
<g transform="translate(250 270)"><rect x="-13" y="-10" width="26" height="20" rx="4" fill="var(--a-teal)"/><path d="M-6-10v-5a6 6 0 0 1 12 0v5" stroke="var(--a-teal)" stroke-width="3" fill="none"/></g>
<g transform="translate(470 270)"><rect x="-13" y="-10" width="26" height="20" rx="4" fill="var(--a-teal)"/><path d="M-6-10v-5a6 6 0 0 1 12 0v5" stroke="var(--a-teal)" stroke-width="3" fill="none"/></g>
</svg>`;
}

/** The closing band: the convertible under the stars, alone in the lot. viewBox 600 260. */
export function finaleArt() {
  return `<svg class="pp-finale-art" viewBox="0 0 600 260" aria-hidden="true" focusable="false">
<path d="M0 170Q150 140 300 158T600 150V260H0Z" fill="var(--a-hill)"/>
<rect y="196" width="600" height="64" fill="var(--a-asphalt1)"/>
${post(150, 226, 1)}${post(450, 226, 1)}
${convertible(300, 200, 1)}
</svg>`;
}

/** The 404 page: a sawhorse closing the lane, and Pip with the popcorn. viewBox 520 300. */
export function closedArt() {
  return `<svg class="pp-closed-art" viewBox="0 0 520 300" aria-hidden="true" focusable="false">
<ellipse cx="260" cy="280" rx="230" ry="14" fill="var(--a-shadow)"/>
<g transform="translate(150 150)">
<path d="M-90 120L-70 0M-50 120L-70 0M90 120L70 0M50 120L70 0" stroke="var(--a-scaffold)" stroke-width="8" stroke-linecap="round"/>
<rect x="-110" y="-24" width="220" height="40" rx="6" fill="var(--a-cream)" stroke="var(--a-ink)" stroke-width="3"/>
<path d="M-90-24l-20 20v-20zM-60-24h20l-50 40h-20zM-10-24h20l-50 40h-20zM40-24h20l-50 40h-20zM90-24h20l-50 40h-20z" fill="var(--a-cherry)"/>
<circle class="pp-bulb" cx="-100" cy="-34" r="7"/><circle class="pp-bulb" cx="100" cy="-34" r="7"/>
</g>
<g transform="translate(390 170)">${face(0, -20, 0.62, 'pip')}<path d="M-30 30Q0 20 30 30V100H-30Z" fill="var(--a-fur)"/><path d="M-16 40Q0 34 16 40V100H-16Z" fill="var(--a-fur-l)"/>${bucket(26, 70, 1.1, true)}</g>
</svg>`;
}
