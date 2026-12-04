// Six word inputs that are kind to typing: paste a whole phrase, an invite
// text or an invite link into any box and it spreads one word per box (also
// when a phone keyboard inserts the clipboard with no paste event), space or
// Enter moves on, Backspace in an empty box goes back, and a word is
// finished as soon as it is a full list word. Wired once with event
// delegation, so it works for every word grid Voodoo renders, now or later.
// Values are written through input events, so v-model stays in step.
// While a word is typed, a list of matching words opens under the box (a
// combobox with a listbox popup, #word-suggest): arrow keys pick, Enter or a
// click takes the word, Escape closes it.

import { WORD_COUNT, normalizeWord, resolveWord, splitPhrase, suggestWords, wordsFromLink } from '../core/words.js?v=2e4b8762ce';

function cellsOf(input) {
  const grid = input.closest('.word-grid');
  return grid ? [...grid.querySelectorAll('.word-field')] : [];
}

function set(input, value) {
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

function mark(input) {
  const cell = input.closest('.word-cell');
  if (!cell) return;
  const raw = input.value.trim();
  const r = resolveWord(raw);
  cell.classList.toggle('is-ok', !!r);
  cell.classList.toggle('is-bad', !!raw && !r && raw.length >= 3);
}

export function wireWordInputs(root, { onComplete } = {}) {
  const list = (root.getElementById ? root : document).getElementById('word-suggest');
  let owner = null;
  let items = [];
  let active = -1;

  const hide = () => {
    if (owner) {
      owner.setAttribute('aria-expanded', 'false');
      owner.removeAttribute('aria-activedescendant');
    }
    owner = null;
    items = [];
    active = -1;
    if (list) {
      list.hidden = true;
      list.replaceChildren();
    }
  };

  const show = (input) => {
    const raw = normalizeWord(input.value);
    const r = resolveWord(raw);
    const next = raw && !(r && r.how === 'exact') ? suggestWords(raw, 5) : [];
    if (!list || !next.length) return hide();
    if (owner && owner !== input) hide();
    owner = input;
    items = next;
    active = -1;
    list.replaceChildren(
      ...items.map((w, i) => {
        const li = document.createElement('li');
        li.id = `word-suggest-${i}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', 'false');
        li.dataset.i = String(i);
        li.textContent = w;
        return li;
      }),
    );
    const box = input.getBoundingClientRect();
    list.style.left = `${Math.round(box.left)}px`;
    list.style.top = `${Math.round(box.bottom + 4)}px`;
    list.style.minWidth = `${Math.round(box.width)}px`;
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };

  const pick = (i) => {
    if (!list || !owner) return;
    active = (i + items.length) % items.length;
    [...list.children].forEach((li, k) => li.setAttribute('aria-selected', k === active ? 'true' : 'false'));
    owner.setAttribute('aria-activedescendant', `word-suggest-${active}`);
  };

  const accept = (i) => {
    const input = owner;
    const word = items[i];
    hide();
    if (!input || !word) return;
    set(input, word);
    mark(input);
    const all = cellsOf(input);
    const k = all.indexOf(input);
    if (k < all.length - 1) all[k + 1].focus();
    else done(input);
  };

  if (list) {
    // mousedown, so the box keeps focus and does not blur before the click.
    list.addEventListener('mousedown', (e) => {
      const li = e.target.closest?.('[role="option"]');
      if (!li) return;
      e.preventDefault();
      accept(Number(li.dataset.i));
    });
    root.addEventListener('focusout', (e) => {
      if (e.target === owner) hide();
    });
    addEventListener('resize', hide);
    addEventListener('scroll', hide, true);
  }

  // how is 'typed' or 'spread': a spread phrase that fills every box joins at once.
  const done = (input, how = 'typed') => {
    const grid = input.closest('.word-grid');
    const all = cellsOf(input);
    if (all.length === WORD_COUNT && all.every((x) => resolveWord(x.value))) onComplete?.(grid?.dataset.prefix || '', how);
  };

  /**
   * Put a pasted phrase, invite text or invite link into the boxes, one word
   * per box, starting at the first box for a whole phrase. Returns false when
   * the text holds a single word, so it stays where it was typed.
   */
  const spread = (input, text) => {
    let parts = wordsFromLink(text) || splitPhrase(text);
    if (parts.length < 2) return false;
    // A share text with a label around the words: keep only the list words.
    if (parts.length > WORD_COUNT) {
      const known = parts.filter((p) => resolveWord(p)?.how === 'exact');
      if (known.length >= WORD_COUNT) parts = known.slice(-WORD_COUNT);
    }
    const all = cellsOf(input);
    const start = parts.length >= WORD_COUNT ? 0 : all.indexOf(input);
    set(input, '');
    parts.slice(0, WORD_COUNT - start).forEach((p, k) => set(all[start + k], normalizeWord(p)));
    all.forEach(mark);
    (all.find((x) => !resolveWord(x.value)) ?? all[WORD_COUNT - 1]).focus();
    done(input, 'spread');
    return true;
  };

  root.addEventListener('paste', (e) => {
    const input = e.target.closest?.('.word-field');
    if (input && spread(input, e.clipboardData?.getData('text') ?? '')) e.preventDefault();
  });

  root.addEventListener('input', (e) => {
    const input = e.target.closest?.('.word-field');
    if (!input || !e.isTrusted) return mark(input || e.target);
    // Phone keyboards often insert the clipboard with an input event and no paste event.
    if (/[^A-Za-zÀ-ɏ]/.test(input.value.trim()) && spread(input, input.value)) return;
    mark(input);
    show(input);
    if (e.inputType && !e.inputType.startsWith('insert')) return;
    const raw = normalizeWord(input.value);
    const r = resolveWord(raw);
    if (!r || r.how !== 'exact' || suggestWords(raw, 2).length !== 1) return;
    const all = cellsOf(input);
    const i = all.indexOf(input);
    if (i < all.length - 1) all[i + 1].focus();
    else done(input);
  });

  root.addEventListener('keydown', (e) => {
    const input = e.target.closest?.('.word-field');
    if (!input) return;
    if (owner === input && items.length) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        return pick(active + (e.key === 'ArrowDown' ? 1 : -1));
      }
      if (e.key === 'Enter' && active >= 0) {
        e.preventDefault();
        return accept(active);
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        return hide();
      }
    }
    const all = cellsOf(input);
    const i = all.indexOf(input);
    if ((e.key === ' ' || e.key === 'Enter') && input.value.trim() && i < all.length - 1) {
      e.preventDefault();
      all[i + 1].focus();
    } else if (e.key === 'Backspace' && !input.value && i > 0) {
      e.preventDefault();
      all[i - 1].focus();
    }
  });

  root.addEventListener(
    'blur',
    (e) => {
      const input = e.target.closest?.('.word-field');
      if (!input) return;
      const r = resolveWord(input.value);
      if (r && r.how !== 'exact') set(input, r.word);
      mark(input);
    },
    true,
  );
}
