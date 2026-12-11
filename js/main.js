'use strict';

/* =====================================================================
   CONTENT — edit everything here.
   Layer numbers (all relative to the bun):
     W     width, 1 = bun width
     ratio image height ÷ image width
     rise  share of its own height the layer adds to the stack
     sink  share of its own height it sinks into the layer below
   ===================================================================== */

const BRAND = {
  name: 'TALL ORDER',
  mark: 'TO',
  cta: 'Order ahead',
  kicker: 'Build-your-own · Counter No. 7',
  title: ['Stack it ', 'your', ' way.'],
  lede: 'Tap a layer in the tray and it drops onto the bun. Stack up to twelve, pull any of them back off, then crown it.',
  currency: '$',
  bunCm: 11, // real bun diameter, used to turn the stack into centimetres
};

const MENU = [
  { label: 'Build', href: '#build' },
  { label: 'Tray', href: '#tray' },
  { label: 'Your order', href: '#receipt' },
];

const BUN = {
  name: 'Sesame bun',
  price: 1.5,
  bottom: { img: 'img/bun-bottom.webp', W: 1,    ratio: 0.585, rise: 0.42, sink: 0 },
  top:    { img: 'img/bun-top.webp',    W: 1.01, ratio: 0.592, rise: 0.92, sink: 0.22 },
};

const LAYERS = [
  { id: 'patty',   name: 'Beef patty',     desc: 'Flame-grilled chuck, criss-cross char.',     price: 3.4, img: 'img/patty.webp',   W: 0.99, ratio: 0.576, rise: 0.20, sink: 0.10 },
  { id: 'chicken', name: 'Crispy chicken', desc: 'Buttermilk thigh, double-dredged crunch.',   price: 3.2, img: 'img/chicken.webp', W: 1.01, ratio: 0.575, rise: 0.20, sink: 0.10 },
  { id: 'cheese',  name: 'Cheddar',        desc: 'Melted till it drips. Then a bit more.',     price: 1.1, img: 'img/cheese.webp',  W: 0.98, ratio: 0.872, rise: 0.10, sink: 0.42 },
  { id: 'bacon',   name: 'Bacon',          desc: 'Maple-smoked strips, cooked extra crisp.',  price: 1.8, img: 'img/bacon.webp',   W: 0.98, ratio: 0.983, rise: 0.10, sink: 0.42 },
  { id: 'lettuce', name: 'Lettuce',        desc: 'Frilly green leaf, ice-cold and crisp.',    price: 0.6, img: 'img/lettuce.webp', W: 1.04, ratio: 0.831, rise: 0.16, sink: 0.24 },
  { id: 'tomato',  name: 'Tomato',         desc: 'Three thick slices, salt and pepper.',      price: 0.7, img: 'img/tomato.webp',  W: 0.94, ratio: 1.033, rise: 0.36, sink: 0.12 },
  { id: 'pickles', name: 'Pickles',        desc: 'Crinkle-cut house dills.',                  price: 0.6, img: 'img/pickles.webp', W: 0.78, ratio: 1.347, rise: 0.08, sink: 0.50 },
  { id: 'onion',   name: 'Red onion',      desc: 'Raw rings for the brave.',                  price: 0.5, img: 'img/onion.webp',   W: 0.80, ratio: 1.155, rise: 0.08, sink: 0.50 },
  { id: 'egg',     name: 'Fried egg',      desc: 'Sunny side up. Napkins advised.',           price: 1.3, img: 'img/egg.webp',     W: 0.98, ratio: 0.627, rise: 0.14, sink: 0.22 },
  { id: 'sauce',   name: 'House sauce',    desc: 'Smoky, peppery, tangy. The secret stays.',  price: 0.6, img: 'img/sauce.webp',   W: 0.86, ratio: 0.698, rise: 0.08, sink: 0.40 },
];

const SIDES = [
  { id: 'fries', name: 'Fries',          desc: 'Skin-on, double-fried, sea salt.',   price: 2.9, img: 'img/fries.webp', ratio: 1.03 },
  { id: 'shake', name: 'Vanilla shake',  desc: 'Hand-spun, whipped cream, cold.',   price: 3.9, img: 'img/shake.webp', ratio: 1.802 },
];

const START = ['lettuce', 'tomato', 'patty', 'cheese'];

const MAX_LAYERS = 12;

/* =====================================================================
   APP
   ===================================================================== */

const HOVER_GAP = 0.08;   // extra float of the top bun above the top layer, in bun widths
const DROP_MS = 720;      // must match the drop keyframes in CSS
const LAND_AT = 0.55;     // fraction of the drop where the layer hits the stack
const MAX_SIDE = 9;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = Object.fromEntries([...LAYERS, ...SIDES].map(x => [x.id, x]));
const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => motionQuery.matches;
const money = n => BRAND.currency + n.toFixed(2);

const state = {
  stack: [],                                      // [{ uid, id }] bottom → top
  sides: Object.fromEntries(SIDES.map(s => [s.id, 0])),
  crowned: false,
  last: null,
  ticket: 1000 + Math.floor(Math.random() * 9000),
};
let uidSeq = 0;
let cardTimer = 0;
let lastFocus = null;

const stage = $('#stage');
const stackEl = $('#stack');
const pieces = new Map();   // uid / 'bottom' / 'top' → element
let skewer = null;

/* ---------- static content ---------- */

function fillContent() {
  $('.brand-mark').textContent = BRAND.mark;
  $('.brand-name').textContent = BRAND.name;
  $('.r-brand').textContent = BRAND.name;
  $('#cta').textContent = BRAND.cta;
  $('#kicker').textContent = BRAND.kicker;
  const [a, em, b] = BRAND.title;
  const h1 = $('#title');
  h1.append(a);
  const e = document.createElement('em'); e.textContent = em; h1.append(e, b);
  $('#lede').textContent = BRAND.lede;
  $('.nav ul').innerHTML = MENU.map(m => `<li><a href="${m.href}">${m.label}</a></li>`).join('');
  $('#r-ticket').textContent = 'Ticket #' + state.ticket;
  $('#r-date').textContent = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  const tile = (x, kind) => `
    <button class="tile" type="button" data-${kind}="${x.id}" title="${x.desc}">
      <span class="tile-img"><img src="${x.img}" alt="" width="1200" height="${Math.round(1200 * (x.ratio || 0.8))}" loading="lazy" decoding="async"></span>
      <span class="tile-name">${x.name}</span>
      <span class="tile-price">${money(x.price)}</span>
      <span class="tile-count" aria-hidden="true"></span>
    </button>`;
  $('#tray-row').innerHTML =
    LAYERS.map(l => tile(l, 'layer')).join('') +
    `<div class="tray-div" role="separator" aria-label="Sides"><span>Sides</span></div>` +
    SIDES.map(s => tile(s, 'side')).join('');

  // buns are fixed pieces
  pieces.set('bottom', makePiece(BUN.bottom.img, 'bun bun-bottom', 'div'));
  pieces.set('top', makePiece(BUN.top.img, 'bun bun-top', 'div'));
  stackEl.append(pieces.get('bottom'), pieces.get('top'));
}

function makePiece(src, cls, tag = 'button') {
  const el = document.createElement(tag);
  el.className = 'piece ' + cls;
  if (tag === 'button') el.type = 'button';
  const img = document.createElement('img');
  img.src = src; img.alt = ''; img.draggable = false; img.decoding = 'async';
  el.append(img);
  return el;
}

/* ---------- stack geometry: one function, one running top ---------- */

function computeLayout() {
  const out = [];
  const bb = BUN.bottom;
  out.push({ key: 'bottom', w: bb.W, b: 0 });
  let top = bb.W * bb.ratio * bb.rise;

  let overhang = 0; // how far the top layer's picture rises above the stack line
  state.stack.forEach(({ uid, id }) => {
    const L = byId[id];
    const h = L.W * L.ratio;
    const b = top - L.sink * h;
    out.push({ key: uid, w: L.W, b });
    top += L.rise * h;
    overhang = Math.max(0, b + h - top);
  });

  const tb = BUN.top;
  const th = tb.W * tb.ratio;
  const seated = top - tb.sink * th;
  const topB = state.crowned ? seated : Math.max(seated, top + overhang * 0.55 - th * 0.1) + HOVER_GAP;
  out.push({ key: 'top', w: tb.W, b: topB });

  out.forEach((p, i) => { p.z = i + 1; });
  return {
    items: out,
    heightUnits: seated + th * tb.rise,     // finished burger height, in bun widths
    extent: topB + th,                      // what has to fit on screen
    skewerB: seated + th * 0.3,
  };
}

function layout() {
  const L = computeLayout();
  for (const p of L.items) {
    const el = pieces.get(p.key);
    if (!el) continue;
    el.style.setProperty('--w', p.w);
    el.style.setProperty('--b', p.b.toFixed(4));
    el.style.zIndex = p.z;
  }
  if (skewer) {
    skewer.style.setProperty('--b', L.skewerB.toFixed(4));
    skewer.style.zIndex = L.items.length - 1; // just under the top bun: the stick shows above it
  }
  fit(L);
  return L;
}

function fit(L = computeLayout()) {
  const r = stage.getBoundingClientRect();
  if (!r.width) return;
  const floor = r.height * 0.11;
  const units = Math.max(L.extent + (state.crowned ? 0.42 : 0.1), 1.25);
  const W = Math.min(r.width * 0.6, (r.height - floor - 12) / units, 380);
  stage.style.setProperty('--W', Math.max(W, 80).toFixed(1) + 'px');
  stage.style.setProperty('--floor', floor.toFixed(1) + 'px');
}

/* ---------- actions ---------- */

function addLayer(id, { quiet = false } = {}) {
  if (state.stack.length >= MAX_LAYERS) {
    setNote(`<b>That's twelve.</b> We're tall, not reckless — pull a layer to add another.`);
    nudge($(`.tile[data-layer="${id}"]`));
    return;
  }
  if (state.crowned) uncrown();
  const uid = 'l' + (++uidSeq);
  state.stack.push({ uid, id });
  const L = byId[id];
  const el = makePiece(L.img, 'layer');
  el.dataset.uid = uid;
  pieces.set(uid, el);
  stackEl.append(el);
  state.last = id;
  layout();
  labelLayers();

  if (!reduced()) {
    el.classList.add('dropping');
    el.addEventListener('animationend', () => el.classList.remove('dropping'), { once: true });
    setTimeout(squash, DROP_MS * LAND_AT);
  }
  if (!quiet) setNote(`<span>Just landed</span> <b>${L.name}</b> — ${L.desc}`);
  update();
}

function removeLayer(uid) {
  const i = state.stack.findIndex(s => s.uid === uid);
  if (i < 0) return;
  const { id } = state.stack[i];
  state.stack.splice(i, 1);
  const el = pieces.get(uid);
  pieces.delete(uid);
  if (state.crowned) uncrown();

  if (el) {
    el.disabled = true;
    el.classList.add('leaving');
    el.removeAttribute('aria-label');
    if (reduced()) el.remove();
    else {
      const dir = i % 2 ? -1 : 1;
      el.animate([
        { transform: 'none', opacity: 1 },
        { transform: `translate(${dir * 40}%, -14%) rotate(${dir * 8}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${dir * 150}%, 10%) rotate(${dir * 24}deg)`, opacity: 0 },
      ], { duration: 480, easing: 'cubic-bezier(.45,0,.7,.4)' }).finished.then(() => el.remove(), () => el.remove());
    }
  }
  layout();
  labelLayers();
  setNote(`<span>Pulled</span> <b>${byId[id].name}</b>. ${state.stack.length ? 'Everything above settles down.' : 'Just bun now. Bold.'}`);
  update();
  return i;
}

function removeOne(id) {
  if (byId[id] && SIDES.includes(byId[id])) {
    state.sides[id] = Math.max(0, state.sides[id] - 1);
    if (state.crowned) uncrown();
    update();
    return;
  }
  for (let i = state.stack.length - 1; i >= 0; i--) {
    if (state.stack[i].id === id) { removeLayer(state.stack[i].uid); return; }
  }
}

function addSide(id) {
  const s = byId[id];
  if (state.sides[id] >= MAX_SIDE) { nudge($(`.tile[data-side="${id}"]`)); return; }
  if (state.crowned) uncrown();
  state.sides[id]++;
  setNote(`<span>On the side</span> <b>${s.name}</b> — ${s.desc}`);
  pop($(`.tile[data-side="${id}"]`));
  update();
}

function squash() {
  if (reduced()) return;
  stackEl.animate([
    { transform: 'scale(1, 1)' },
    { transform: 'scale(1.035, 0.94)', offset: 0.3 },
    { transform: 'scale(0.99, 1.02)', offset: 0.65 },
    { transform: 'scale(1, 1)' },
  ], { duration: 360, easing: 'ease-out' });
}

function crown() {
  if (!state.stack.length) {
    setNote(`<b>Nothing to crown yet.</b> Tap a layer in the tray first.`);
    return;
  }
  if (state.crowned) { openCard(); return; }
  state.crowned = true;
  stage.classList.add('is-crowned');
  skewer = document.createElement('div');
  skewer.className = 'skewer';
  skewer.setAttribute('aria-hidden', 'true');
  skewer.innerHTML = `<span class="skewer-flag">${BRAND.mark}</span>`;
  stackEl.append(skewer);
  layout();
  if (!reduced()) setTimeout(squash, 380);
  setNote(`<span>Crowned</span> <b>${state.stack.length} layers</b>, skewered and ready.`);
  update();
  clearTimeout(cardTimer);
  cardTimer = setTimeout(openCard, 1500);
}

function uncrown() {
  state.crowned = false;
  clearTimeout(cardTimer);
  stage.classList.remove('is-crowned');
  if (skewer) { skewer.remove(); skewer = null; }
}

function reset() {
  closeCard(false);
  uncrown();
  for (const { uid } of [...state.stack]) removeLayer(uid);
  SIDES.forEach(s => { state.sides[s.id] = 0; });
  state.ticket = 1000 + Math.floor(Math.random() * 9000);
  $('#r-ticket').textContent = 'Ticket #' + state.ticket;
  dropStart(reduced() ? 0 : 420);
}

function dropStart(delay = 0) {
  const gap = reduced() ? 0 : 170;
  START.forEach((id, k) => {
    const run = () => addLayer(id, { quiet: true });
    if (!delay && !gap) run(); else setTimeout(run, delay + k * gap);
  });
  setTimeout(() => setNote(`<span>House start</span> <b>${START.map(i => byId[i].name).join(', ')}</b>. Make it yours.`), delay + START.length * gap + 10);
}

/* ---------- views ---------- */

function labelLayers() {
  const n = state.stack.length;
  state.stack.forEach(({ uid, id }, i) => {
    const el = pieces.get(uid);
    if (el) el.setAttribute('aria-label', `Remove ${byId[id].name}, layer ${i + 1} of ${n}`);
  });
}

function totals() {
  const counts = {};
  state.stack.forEach(({ id }) => { counts[id] = (counts[id] || 0) + 1; });
  const lines = [{ id: 'bun', name: BUN.name, n: 1, price: BUN.price, fixed: true }];
  // one line per kind of layer, in the order they first went on
  [...new Set(state.stack.map(s => s.id))].forEach(id => lines.push({ id, name: byId[id].name, n: counts[id], price: byId[id].price * counts[id] }));
  SIDES.forEach(s => { if (state.sides[s.id]) lines.push({ id: s.id, name: s.name, n: state.sides[s.id], price: s.price * state.sides[s.id], side: true }); });
  const total = lines.reduce((a, l) => a + l.price, 0);
  return { lines, counts, total };
}

function update() {
  const { lines, counts, total } = totals();
  const L = computeLayout();
  const cm = L.heightUnits * BRAND.bunCm;

  const focusedMinus = document.activeElement?.closest?.('.minus')?.dataset.id;
  $('#lines').innerHTML = lines.map(l => `
    <li class="${l.side ? 'is-side' : ''}">
      <span class="ln-name">${l.name}</span>
      <span class="ln-x">${l.n > 1 ? '×' + l.n : ''}</span>
      ${l.fixed ? '<span class="minus-gap"></span>'
                : `<button class="minus" type="button" data-id="${l.id}" aria-label="Remove one ${l.name}">−</button>`}
      <span class="ln-price">${money(l.price)}</span>
    </li>`).join('');
  if (focusedMinus) ($(`.minus[data-id="${focusedMinus}"]`) || $('.btn-crown'))?.focus();

  tween($('#r-total'), total, money);
  tween($('#m-total'), total, money);
  tween($('#r-height'), cm, v => v.toFixed(1));
  tween($('#r-count'), state.stack.length, v => String(Math.round(v)));

  const full = state.stack.length >= MAX_LAYERS;
  $$('.tile[data-layer]').forEach(t => {
    const l = byId[t.dataset.layer];
    const n = counts[l.id] || 0;
    t.querySelector('.tile-count').textContent = n ? n : '';
    t.classList.toggle('has-count', n > 0);
    t.classList.toggle('is-full', full);
    t.setAttribute('aria-disabled', full);
    t.setAttribute('aria-label', `Add ${l.name}, ${money(l.price)}${n ? `, ${n} in the burger` : ''}${full ? '. The burger is full' : ''}`);
  });
  $$('.tile[data-side]').forEach(t => {
    const s = byId[t.dataset.side];
    const n = state.sides[s.id];
    t.querySelector('.tile-count').textContent = n ? n : '';
    t.classList.toggle('has-count', n > 0);
    t.setAttribute('aria-label', `Add ${s.name} on the side, ${money(s.price)}${n ? `, ${n} ordered` : ''}`);
  });
  $$('[data-act="crown"]').forEach(b => {
    b.setAttribute('aria-disabled', !state.stack.length);
    b.textContent = state.crowned ? 'Crowned ✓' : 'Crown it';
  });
}

function setNote(html) { $('#note').innerHTML = html; }

function tween(el, to, fmt, dur = 650) {
  cancelAnimationFrame(el._raf);
  const from = el._cur ?? to;
  if (reduced() || from === to) { el._cur = to; el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / dur);
    el._cur = from + (to - from) * (1 - Math.pow(1 - k, 3));
    el.textContent = fmt(el._cur);
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

function pop(el) {
  if (!el || reduced()) return;
  el.animate([{ transform: 'scale(1)' }, { transform: 'scale(.92)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
}
function nudge(el) {
  if (!el || reduced()) return;
  el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 300 });
}

/* ---------- order card ---------- */

function openCard() {
  if (!state.crowned) return;
  const { lines, total } = totals();
  const cm = computeLayout().heightUnits * BRAND.bunCm;
  const card = $('#card');
  card.innerHTML = `
    <p class="card-kicker">Order ${BRAND.mark}-${state.ticket} · ready in about ${6 + state.stack.length} min</p>
    <h2 id="card-title">Crowned. <em>Tall</em> order.</h2>
    <p class="card-sub">${state.stack.length} layer${state.stack.length === 1 ? '' : 's'} · ${cm.toFixed(1)} cm of burger</p>
    <ul class="card-lines">${lines.map(l => `<li><span>${l.name}${l.n > 1 ? ' ×' + l.n : ''}</span><span>${money(l.price)}</span></li>`).join('')}</ul>
    <p class="card-total"><span>Total</span><strong>${money(total)}</strong></p>
    <div class="card-actions">
      <button class="btn btn-crown" type="button" data-card="again">Build another</button>
      <button class="btn btn-ghost" type="button" data-card="close">Keep editing</button>
    </div>`;
  lastFocus = document.activeElement;
  const ov = $('#overlay');
  ov.hidden = false;
  requestAnimationFrame(() => ov.classList.add('is-open'));
  document.body.classList.add('modal-open');
  $('[data-card="close"]', card).focus();
}

function closeCard(restore = true) {
  const ov = $('#overlay');
  if (ov.hidden) return;
  ov.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  const done = () => { ov.hidden = true; };
  if (reduced()) done(); else setTimeout(done, 250);
  if (restore) (lastFocus && document.contains(lastFocus) ? lastFocus : $('.btn-crown'))?.focus();
}

/* ---------- events ---------- */

function bind() {
  $('#tray-row').addEventListener('click', e => {
    const t = e.target.closest('.tile');
    if (!t) return;
    if (t.dataset.layer) { pop(t); addLayer(t.dataset.layer); }
    else if (t.dataset.side) addSide(t.dataset.side);
  });

  stackEl.addEventListener('click', e => {
    const el = e.target.closest('.layer');
    if (!el || el.classList.contains('leaving')) return;
    const hadFocus = document.activeElement === el;
    const i = removeLayer(el.dataset.uid);
    if (hadFocus) {
      const next = state.stack[Math.min(i, state.stack.length - 1)];
      (next ? pieces.get(next.uid) : $('.tile[data-layer]'))?.focus();
    }
  });

  $('#lines').addEventListener('click', e => {
    const b = e.target.closest('.minus');
    if (b) removeOne(b.dataset.id);
  });

  document.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'crown') crown();
    if (act === 'reset') reset();
  });
  $('#cta').addEventListener('click', crown);

  const ov = $('#overlay');
  ov.addEventListener('click', e => {
    if (e.target === ov) return closeCard();
    const a = e.target.closest('[data-card]')?.dataset.card;
    if (a === 'close') closeCard();
    if (a === 'again') { closeCard(false); reset(); $('.tile[data-layer]')?.focus(); }
  });

  document.addEventListener('keydown', e => {
    if (ov.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeCard(); }
    if (e.key === 'Tab') { // keep focus inside the card
      const f = $$('button', ov);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let raf = 0;
  new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => fit()); }).observe(stage);
}

fillContent();
bind();
layout();
update();
dropStart(reduced() ? 0 : 350);
