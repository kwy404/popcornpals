// popcornpals site. Voodoo.js (https://github.com/kwy404/Voodoo.js) runs the
// declared parts: the theme toggle, the language menu, the mobile menu, the
// hang tag switch and the copy button. It is loaded with data-manual and
// started here. This module adds the drive-in effects: headlights that flash
// on the main call to action, frames that come up as they scroll into view,
// and the little car that drives past the roadside install signs.

const root = document.documentElement;
const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
const still = () => reduced?.matches ?? false;

let started = false;
function startVoodoo() {
  if (started || !window.V) return;
  started = true;
  window.V.start();
}

// Every "Start a room" button flashes the headlights of the cars in the lot.
function armHonk() {
  let timer = 0;
  const on = () => {
    clearTimeout(timer);
    root.classList.add('pp-honk');
  };
  const off = () => {
    timer = setTimeout(() => root.classList.remove('pp-honk'), 250);
  };
  for (const el of document.querySelectorAll('[data-honk]')) {
    el.addEventListener('pointerenter', on);
    el.addEventListener('pointerleave', off);
    el.addEventListener('focus', on);
    el.addEventListener('blur', off);
  }
}

function armReveal() {
  const items = [...document.querySelectorAll('.pp-reveal')];
  if (!items.length || still() || !('IntersectionObserver' in window)) return;
  root.classList.add('pp-armed');
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        seen.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  for (const el of items) seen.observe(el);
  reduced?.addEventListener?.('change', () => {
    if (still()) for (const el of items) el.classList.add('is-in');
  });
}

// The car on the road under the install signs follows the scroll.
function armDriver() {
  const road = document.querySelector('.pp-highway');
  if (!road) return;
  let queued = false;
  const paint = () => {
    queued = false;
    const box = road.getBoundingClientRect();
    const h = window.innerHeight || 1;
    const p = Math.min(1, Math.max(0, (h - box.top) / (h + box.height * 0.6)));
    road.style.setProperty('--drive', p.toFixed(3));
  };
  addEventListener('scroll', () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(paint);
    }
  }, { passive: true });
  paint();
}

// The copy button says "Copied" for a moment, in the page language.
function armCopy() {
  for (const btn of document.querySelectorAll('.pp-hash-copy')) {
    const label = btn.querySelector('.pp-copy-text');
    if (!label) continue;
    const idle = label.textContent;
    btn.addEventListener('click', () => {
      label.textContent = btn.dataset.copied || idle;
      setTimeout(() => (label.textContent = idle), 1800);
    });
  }
}

// A language picked in the menu is remembered, so the English home does not
// send the visitor back to the browser language.
function armLang() {
  for (const a of document.querySelectorAll('[data-lang]')) {
    a.addEventListener('click', () => {
      try {
        localStorage.setItem('pp:lang', JSON.stringify(a.dataset.lang));
      } catch {
        // storage can be blocked; the link still works
      }
    });
  }
}

function boot() {
  startVoodoo();
  armHonk();
  armReveal();
  armDriver();
  armCopy();
  armLang();
}

// Voodoo is a deferred classic script, so it has run by the time this module
// does; wait for the load event anyway in case the CDN is slow.
if (window.V) boot();
else addEventListener('load', boot, { once: true });
