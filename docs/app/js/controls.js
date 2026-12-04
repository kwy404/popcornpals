// Custom form controls, so the app shows no browser default select, range or
// checkbox. Voodoo.js renders the markup and keeps it in step with the state
// (index.html); this module gives it behavior with event delegation, so it
// works for every control Voodoo renders, now or later.
//
//   [data-select]  a select only combobox: a button with role="combobox" and a
//                  role="listbox" popup. Arrow keys, Home/End, Enter or Space,
//                  Escape, type to jump, click. Fires "pp-change" with the value
//                  on the [data-select] element.
//   [data-slider]  role="slider": arrow keys, Page Up/Down, Home/End and
//                  pointer dragging. Fires "pp-slide" while it moves and
//                  "pp-commit" when it settles, with the value as detail.
//
// Switches are plain buttons with role="switch" and need no code here.

const fire = (el, type, detail) => el.dispatchEvent(new CustomEvent(type, { detail, bubbles: true }));

// ------------------------------------------------------------------ select

function parts(box) {
  const button = box.querySelector('[role="combobox"]');
  const list = box.querySelector('[role="listbox"]');
  const options = list ? [...list.querySelectorAll('[role="option"]')] : [];
  return { button, list, options };
}

function setActive(box, index) {
  const { button, options } = parts(box);
  options.forEach((o, i) => o.classList.toggle('is-active', i === index));
  const o = options[index];
  if (o) {
    if (!o.id) o.id = `${box.id || button.id || 'pp-select'}-opt-${index}`;
    button.setAttribute('aria-activedescendant', o.id);
    o.scrollIntoView?.({ block: 'nearest' });
  } else button.removeAttribute('aria-activedescendant');
  box.dataset.active = String(index);
}

function open(box) {
  const { button, list, options } = parts(box);
  if (!button || !list || button.disabled || button.getAttribute('aria-disabled') === 'true') return;
  closeAll(box);
  list.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  box.classList.add('is-open');
  const sel = options.findIndex((o) => o.getAttribute('aria-selected') === 'true');
  setActive(box, sel < 0 ? 0 : sel);
}

function close(box, focus = false) {
  const { button, list } = parts(box);
  if (!list || list.hidden) return;
  list.hidden = true;
  button?.setAttribute('aria-expanded', 'false');
  button?.removeAttribute('aria-activedescendant');
  box.classList.remove('is-open');
  if (focus) button?.focus();
}

function closeAll(except) {
  for (const b of document.querySelectorAll('[data-select].is-open')) if (b !== except) close(b);
}

function choose(box, option) {
  if (!option || option.getAttribute('aria-disabled') === 'true') return;
  close(box, true);
  fire(box, 'pp-change', option.dataset.value ?? '');
}

function onSelectKey(e, box) {
  const { list, options } = parts(box);
  const isOpen = list && !list.hidden;
  const cur = Number(box.dataset.active ?? -1);
  const last = options.length - 1;
  const go = (i) => (isOpen ? setActive(box, Math.max(0, Math.min(last, i))) : open(box));
  switch (e.key) {
    case 'ArrowDown':
      go(cur + 1);
      break;
    case 'ArrowUp':
      go(cur - 1);
      break;
    case 'Home':
      if (!isOpen) return;
      setActive(box, 0);
      break;
    case 'End':
      if (!isOpen) return;
      setActive(box, last);
      break;
    case 'Enter':
    case ' ':
      if (isOpen) choose(box, options[cur]);
      else open(box);
      break;
    case 'Escape':
      if (!isOpen) return;
      close(box, true);
      break;
    case 'Tab':
      if (isOpen) close(box);
      return;
    default: {
      if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const from = isOpen ? cur + 1 : 0;
      const order = [...options.slice(from), ...options.slice(0, from)];
      const hit = order.find((o) => o.textContent.trim().toLowerCase().startsWith(k));
      if (!hit) return;
      if (!isOpen) open(box);
      setActive(box, options.indexOf(hit));
    }
  }
  e.preventDefault();
}

// ------------------------------------------------------------------ slider

function sliderValue(el, clientX) {
  const box = el.getBoundingClientRect();
  const min = Number(el.dataset.min || 0);
  const max = Number(el.dataset.max || 0);
  const t = box.width ? Math.max(0, Math.min(1, (clientX - box.left) / box.width)) : 0;
  return min + t * (max - min);
}

function sliderOff(el) {
  return el.getAttribute('aria-disabled') === 'true' || !(Number(el.dataset.max) > Number(el.dataset.min || 0));
}

function onSliderKey(e, el) {
  if (sliderOff(el)) return;
  const min = Number(el.dataset.min || 0);
  const max = Number(el.dataset.max || 0);
  const now = Number(el.getAttribute('aria-valuenow') || 0);
  const step = Number(el.dataset.step || 1);
  const big = Number(el.dataset.big || step * 10);
  const moves = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: big, PageDown: -big };
  let next;
  if (e.key in moves) next = now + moves[e.key];
  else if (e.key === 'Home') next = min;
  else if (e.key === 'End') next = max;
  else return;
  e.preventDefault();
  fire(el, 'pp-commit', Math.max(min, Math.min(max, next)));
}

// ------------------------------------------------------------------ wiring

export function wireControls(root = document) {
  let dragging = null;

  root.addEventListener('click', (e) => {
    const option = e.target.closest?.('[data-select] [role="option"]');
    if (option) return choose(option.closest('[data-select]'), option);
    const button = e.target.closest?.('[data-select] [role="combobox"]');
    if (button) {
      const box = button.closest('[data-select]');
      return box.classList.contains('is-open') ? close(box) : open(box);
    }
    closeAll(null);
  });

  root.addEventListener('keydown', (e) => {
    const button = e.target.closest?.('[data-select] [role="combobox"]');
    if (button) return onSelectKey(e, button.closest('[data-select]'));
    const slider = e.target.closest?.('[data-slider]');
    if (slider) onSliderKey(e, slider);
  });

  root.addEventListener('pointerdown', (e) => {
    const el = e.target.closest?.('[data-slider]');
    if (!el || e.button > 0 || sliderOff(el)) return;
    dragging = el;
    el.setPointerCapture?.(e.pointerId);
    el.focus();
    el.classList.add('is-dragging');
    fire(el, 'pp-slide', sliderValue(el, e.clientX));
  });
  root.addEventListener('pointermove', (e) => {
    if (dragging) fire(dragging, 'pp-slide', sliderValue(dragging, e.clientX));
  });
  const up = (e) => {
    if (!dragging) return;
    const el = dragging;
    dragging = null;
    el.classList.remove('is-dragging');
    fire(el, 'pp-commit', sliderValue(el, e.clientX));
  };
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', () => {
    if (!dragging) return;
    dragging.classList.remove('is-dragging');
    fire(dragging, 'pp-commit', Number(dragging.getAttribute('aria-valuenow') || 0));
    dragging = null;
  });

  // A select whose button scrolls away or loses focus to elsewhere closes.
  root.addEventListener('focusin', (e) => {
    if (!e.target.closest?.('[data-select]')) closeAll(null);
  });
}
