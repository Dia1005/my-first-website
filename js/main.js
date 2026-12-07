/* =========================================================================
   BIG BILL — build-your-own burger
   All content lives in the lists below. Edit them; the page follows.

   Layer geometry (all in units of the bun width W):
     w     — width of the layer, 1 = bun width
     ratio — image height ÷ image width
     rise  — share of its own height the layer adds to the stack
     sink  — share of its own height it sinks into the layer below
   ========================================================================= */

const BRAND = {
  name: 'BIG BILL',
  eyebrow: 'Build-your-own · Counter 01',
  lede: 'Tap a layer in the tray and it drops onto the bun. Tap a layer on the burger to take it back off.',
  cta: 'Order now',
  currency: '$',
  bunCm: 10.5, // real-world width of the bun, used for the height in cm
};

const MENU = [
  { label: 'Burgers', href: '#title' },
  { label: 'Sides', href: '#tray' },
  { label: 'Your order', href: '#receipt' },
  { label: 'Find us', href: '#' },
];

const BUN = {
  name: 'Sesame brioche bun',
  price: 1.5,
  bottom: { img: 'img/bun-bottom.webp', w: 1, ratio: 0.586, rise: 0.56, sink: 0 },
  top: { img: 'img/bun-top.webp', w: 1.02, ratio: 0.594, rise: 1, sink: 0.42 },
};

const LAYERS = [
  { id: 'patty', name: 'Beef patty', desc: '150 g chuck, flame-grilled', price: 3.5, img: 'img/patty.webp', w: 0.96, ratio: 0.576, rise: 0.5, sink: 0.3 },
  { id: 'chicken', name: 'Crispy chicken', desc: 'Buttermilk thigh, double-dredged', price: 3.2, img: 'img/chicken.webp', w: 0.96, ratio: 0.578, rise: 0.5, sink: 0.3 },
  { id: 'cheese', name: 'Cheddar', desc: 'Aged, melted till it drips', price: 1.2, img: 'img/cheese.webp', w: 1.02, ratio: 0.874, rise: 0.16, sink: 0.62 },
  { id: 'bacon', name: 'Smoked bacon', desc: 'Three strips, extra crisp', price: 1.8, img: 'img/bacon.webp', w: 0.9, ratio: 0.982, rise: 0.16, sink: 0.66 },
  { id: 'egg', name: 'Fried egg', desc: 'Sunny side, runny yolk', price: 1.4, img: 'img/egg.webp', w: 0.94, ratio: 0.628, rise: 0.3, sink: 0.52 },
  { id: 'lettuce', name: 'Iceberg leaf', desc: 'Cold, crunchy, ruffled', price: 0.6, img: 'img/lettuce.webp', w: 1.04, ratio: 0.829, rise: 0.2, sink: 0.58 },
  { id: 'tomato', name: 'Tomato', desc: 'Three thick beefsteak slices', price: 0.8, img: 'img/tomato.webp', w: 0.86, ratio: 1.035, rise: 0.34, sink: 0.4 },
  { id: 'onion', name: 'Red onion', desc: 'Raw rings, sharp and sweet', price: 0.5, img: 'img/onion.webp', w: 0.82, ratio: 1.154, rise: 0.13, sink: 0.7 },
  { id: 'pickles', name: 'Pickles', desc: 'Crinkle-cut dill chips', price: 0.6, img: 'img/pickles.webp', w: 0.74, ratio: 1.344, rise: 0.11, sink: 0.72 },
  { id: 'sauce', name: 'Bill sauce', desc: 'Smoky, tangy, secret', price: 0.7, img: 'img/sauce.webp', w: 0.86, ratio: 0.7, rise: 0.16, sink: 0.6 },
];

const SIDES = [
  { id: 'fries', name: 'Fries', desc: 'Skin-on, sea salt', price: 2.9, img: 'img/fries.webp' },
  { id: 'shake', name: 'Vanilla shake', desc: 'Thick, with whipped cream', price: 4.5, img: 'img/milkshake.webp' },
];

const START = ['lettuce', 'patty', 'cheese', 'sauce'];

const MAX_LAYERS = 12;

/* =========================================================================
   Below this line: behaviour.
   ========================================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = Object.fromEntries(LAYERS.map((l) => [l.id, l]));
const sideById = Object.fromEntries(SIDES.map((s) => [s.id, s]));
const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
const calm = () => reduceMQ.matches;
const money = (n) => BRAND.currency + n.toFixed(2);

const HOVER_GAP = 0.16; // how far the top bun floats above the stack, in W

const state = {
  stack: [], // [{ uid, id }], bottom → top
  sides: Object.fromEntries(SIDES.map((s) => [s.id, 0])),
  crowned: false,
  last: null,
  uid: 0,
  busy: false,
};

const els = {
  burger: $('[data-burger]'),
  stack: $('[data-stack]'),
  sides: $('[data-sides]'),
  trayLayers: $('[data-tray-layers]'),
  traySides: $('[data-tray-sides]'),
  lines: $('[data-lines]'),
  last: $('[data-last]'),
  card: $('[data-card]'),
  nodes: new Map(), // uid → layer button
};

/* ---------- static content ---------- */

function fillBrand() {
  $$('[data-brand-name]').forEach((el) => (el.textContent = BRAND.name));
  $('[data-brand-eyebrow]').textContent = BRAND.eyebrow;
  $('[data-brand-lede]').textContent = BRAND.lede;
  $('[data-brand-cta]').textContent = BRAND.cta;
  $('[data-menu]').innerHTML = MENU.map((m) => `<li><a href="${m.href}">${m.label}</a></li>`).join('');
  const d = new Date();
  $('[data-slip]').textContent = `Slip #${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')} · ${d.toLocaleDateString('en-GB')}`;
}

function tile(item, kind) {
  return `<li><button class="tile" type="button" data-${kind}="${item.id}">
    <img class="tile__img" src="${item.img}" alt="" width="72" height="72" loading="eager">
    <span class="tile__name">${item.name}</span>
    <span class="tile__price">${money(item.price)}</span>
    <span class="tile__count" aria-hidden="true">0</span>
  </button></li>`;
}

function buildTray() {
  els.trayLayers.innerHTML = LAYERS.map((l) => tile(l, 'add')).join('');
  els.traySides.innerHTML = SIDES.map((s) => tile(s, 'side')).join('');
  els.sides.innerHTML = SIDES.map((s) => `<figure class="side side--${s.id}" data-side-fig="${s.id}">
      <img src="${s.img}" alt=""><figcaption></figcaption></figure>`).join('');
}

/* ---------- burger DOM ---------- */

function makeLayerNode(def, { removable = true, cls = '' } = {}) {
  const node = document.createElement(removable ? 'button' : 'div');
  node.className = `layer ${cls}`;
  if (removable) {
    node.type = 'button';
    node.setAttribute('aria-label', `Remove ${def.name} from the burger`);
  } else {
    node.setAttribute('aria-hidden', 'true');
  }
  node.style.setProperty('--w', def.w);
  node.style.setProperty('--ratio', def.ratio);
  node.innerHTML = `<span class="layer__inner"><img src="${def.img}" alt="" draggable="false"></span>`;
  return node;
}

const bunBottom = makeLayerNode(BUN.bottom, { removable: false, cls: 'layer--bun' });
const bunTop = makeLayerNode(BUN.top, { removable: false, cls: 'layer--bun layer--top is-floating' });
const pick = document.createElement('div');
pick.className = 'pick';
pick.setAttribute('aria-hidden', 'true');
pick.innerHTML = '<span class="pick__stick"></span><span class="pick__flag">BB</span>';

/* ---------- geometry: one function, one running "top" ---------- */

let heightUnits = 0;

function layout() {
  const h = (d) => d.w * d.ratio; // layer height in W
  const place = (node, bottom, z) => {
    node.style.setProperty('--b', bottom.toFixed(4));
    node.style.zIndex = z;
  };

  let top = 0;
  place(bunBottom, 0, 1);
  top = h(BUN.bottom) * BUN.bottom.rise;

  state.stack.forEach((item, i) => {
    const d = byId[item.id];
    const bottom = top - h(d) * d.sink;
    place(els.nodes.get(item.uid), bottom, i + 2);
    top += h(d) * d.rise;
  });

  const z = state.stack.length + 2;
  const seated = top - h(BUN.top) * BUN.top.sink;
  const topBottom = state.crowned ? seated : top + HOVER_GAP;
  place(bunTop, topBottom, z);
  place(pick, seated + h(BUN.top) * 0.45, z + 1);

  heightUnits = seated + h(BUN.top);
  fit(topBottom + h(BUN.top) + (state.crowned ? 0.42 : 0.05));
}

// Shrink W when the stack would outgrow the stage.
const probe = document.createElement('span');
probe.className = 'burger__probe';
function fit(units) {
  const stage = els.burger.parentElement;
  const base = probe.offsetWidth || 300; // resolved value of --W-base
  const room = els.burger.offsetTop - 16; // the burger box has no height: offsetTop is its base line
  const W = Math.max(84, Math.min(base, room / Math.max(units, 1.2), stage.clientWidth * 0.9));
  stage.style.setProperty('--W', `${W.toFixed(1)}px`);
}

/* ---------- motion helpers ---------- */

function animate(el, frames, opts) {
  if (calm() || !el.animate) return { finished: Promise.resolve() };
  return el.animate(frames, { fill: 'none', ...opts });
}

function dropIn(node, delay = 0) {
  const inner = $('.layer__inner', node);
  const rect = node.getBoundingClientRect();
  const fall = rect.bottom + 60;
  const tilt = (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 10);
  const dur = 860;
  const land = 0.52;
  const a = animate(inner, [
    { transform: `translateY(${-fall}px) rotate(${tilt}deg)`, opacity: 1, easing: 'cubic-bezier(.55,0,.9,.6)' },
    { transform: 'translateY(0) rotate(0deg) scale(1,1)', opacity: 1, offset: land },
    { transform: 'translateY(0) scale(1.14,.74)', opacity: 1, offset: land + 0.1, easing: 'ease-out' },
    { transform: 'translateY(-16%) scale(.95,1.07)', opacity: 1, offset: land + 0.27, easing: 'ease-in' },
    { transform: 'translateY(0) scale(1.03,.97)', opacity: 1, offset: 0.92 },
    { transform: 'none', opacity: 1 },
  ], { duration: dur, delay, fill: 'backwards' });
  animate(els.stack, [
    { transform: 'none' },
    { transform: 'scale(1.025,.95)', offset: 0.35 },
    { transform: 'scale(.995,1.01)', offset: 0.7 },
    { transform: 'none' },
  ], { duration: 340, delay: delay + dur * land, easing: 'ease-out' });
  return a;
}

function slideOut(node) {
  node.classList.add('is-leaving');
  node.disabled = true;
  const dir = Math.random() < 0.5 ? -1 : 1;
  const a = animate($('.layer__inner', node), [
    { transform: 'none', opacity: 1 },
    { transform: `translate(${dir * 12}%, -18%) rotate(${dir * 6}deg)`, opacity: 1, offset: 0.25 },
    { transform: `translate(${dir * 160}%, 10%) rotate(${dir * 24}deg)`, opacity: 0 },
  ], { duration: 520, easing: 'cubic-bezier(.4,0,.7,.2)', fill: 'forwards' });
  return a.finished.then(() => node.remove());
}

// Count numbers up/down to a new value.
function tween(el, to, fmt) {
  const from = el._v ?? 0;
  el._v = to;
  cancelAnimationFrame(el._raf);
  if (calm() || from === to) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const dur = 520;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

/* ---------- actions ---------- */

function addLayer(id, { delay = 0, quiet = false } = {}) {
  if (state.stack.length >= MAX_LAYERS) return;
  if (state.crowned) uncrown();
  const item = { uid: ++state.uid, id };
  state.stack.push(item);
  const node = makeLayerNode(byId[id]);
  node.dataset.uid = item.uid;
  els.nodes.set(item.uid, node);
  els.stack.insertBefore(node, bunTop);
  layout();
  dropIn(node, delay);
  if (!quiet) state.last = id;
  render();
}

function removeLayer(uid) {
  const i = state.stack.findIndex((s) => s.uid === uid);
  if (i < 0) return;
  if (state.crowned) uncrown();
  const [item] = state.stack.splice(i, 1);
  const node = els.nodes.get(uid);
  els.nodes.delete(uid);
  slideOut(node);
  layout();
  render(`${byId[item.id].name} is off the burger.`);
  // keep focus somewhere sensible after the button disappears
  if (document.activeElement === node) {
    const next = els.nodes.get(state.stack[Math.min(i, state.stack.length - 1)]?.uid);
    (next || $(`[data-add="${item.id}"]`)).focus();
  }
}

function removeOneOf(id) {
  const top = [...state.stack].reverse().find((s) => s.id === id);
  if (top) removeLayer(top.uid);
}

function setSide(id, delta) {
  state.sides[id] = Math.max(0, state.sides[id] + delta);
  const fig = $(`[data-side-fig="${id}"]`);
  if (delta > 0) {
    state.last = id;
    animate(fig, [
      { transform: 'translateY(30%) scale(.6)', opacity: 0 },
      { transform: 'translateY(-6%) scale(1.06)', opacity: 1, offset: 0.6 },
      { transform: 'none', opacity: 1 },
    ], { duration: 480, easing: 'cubic-bezier(.3,1.4,.5,1)' });
  }
  render(delta < 0 ? `One ${sideById[id].name.toLowerCase()} removed.` : undefined);
}

function uncrown() {
  state.crowned = false;
  bunTop.classList.add('is-floating');
  pick.remove();
  clearTimeout(state.cardTimer);
  state.busy = false;
}

function crown() {
  if (state.crowned) { openCard(); return; }
  if (state.busy) return;
  state.busy = true;
  state.crowned = true;
  bunTop.classList.remove('is-floating');
  layout();
  render();
  animate(els.stack, [
    { transform: 'none' },
    { transform: 'scale(1.02,.96)', offset: 0.4 },
    { transform: 'none' },
  ], { duration: 360, delay: 380, easing: 'ease-out' });
  setTimeout(() => {
    if (!state.crowned) return;
    els.stack.append(pick);
    layout();
    animate(pick, [
      { transform: 'translate(-50%, -140%)', opacity: 0 },
      { transform: 'translate(-50%, -140%)', opacity: 1, offset: 0.2 },
      { transform: 'translate(-50%, 6%)', opacity: 1, offset: 0.75, easing: 'ease-out' },
      { transform: 'translate(-50%, 0)', opacity: 1 },
    ], { duration: 520, easing: 'cubic-bezier(.6,0,.9,.5)' });
  }, calm() ? 0 : 520);
  state.cardTimer = setTimeout(() => { state.busy = false; openCard(); }, 1500);
}

function reset() {
  closeCard();
  uncrown();
  const leaving = [...els.nodes.values()];
  state.stack = [];
  els.nodes.clear();
  Object.keys(state.sides).forEach((k) => (state.sides[k] = 0));
  state.last = null;
  leaving.forEach((n, i) => setTimeout(() => slideOut(n), calm() ? 0 : i * 40));
  layout();
  render('Fresh bun. Start stacking.');
  setTimeout(seed, calm() ? 0 : 420 + leaving.length * 40);
}

function seed() {
  START.forEach((id, i) => addLayer(id, { delay: calm() ? 0 : i * 170, quiet: true }));
  render('Starter stack is on. Tap the tray to add more, or tap a layer to take it off.');
}

/* ---------- order card ---------- */

let returnFocus = null;

function openCard() {
  if (els.card.open) return;
  const { lines, total } = summary();
  $('[data-card-no]').textContent = `Order BB-${String(1000 + ((state.uid * 37) % 9000))}`;
  $('[data-card-lines]').innerHTML = lines
    .map((l) => `<li><span>${l.name}${l.n > 1 ? ` ×${l.n}` : ''}</span><span>${money(l.sum)}</span></li>`)
    .join('');
  $('[data-card-height]').textContent = `${(heightUnits * BRAND.bunCm).toFixed(1)} cm`;
  $('[data-card-total]').textContent = money(total);
  returnFocus = document.activeElement;
  els.card.showModal();
  $('.card__actions .btn', els.card).focus();
}

function closeCard() {
  if (!els.card.open) return;
  els.card.close();
}

els.card.addEventListener('close', () => {
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
});
// Native <dialog> closes on Escape; keep a listener as a belt-and-braces fallback.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && els.card.open) closeCard();
});
els.card.addEventListener('click', (e) => {
  if (e.target === els.card) closeCard(); // click on the blurred backdrop
});

/* ---------- receipt + tray state ---------- */

function summary() {
  const counts = new Map();
  state.stack.forEach((s) => counts.set(s.id, (counts.get(s.id) || 0) + 1));
  const lines = [{ id: 'bun', name: BUN.name, n: 1, sum: BUN.price, fixed: true }];
  counts.forEach((n, id) => lines.push({ id, name: byId[id].name, n, sum: n * byId[id].price, kind: 'layer' }));
  SIDES.forEach((s) => state.sides[s.id] && lines.push({ id: s.id, name: s.name, n: state.sides[s.id], sum: state.sides[s.id] * s.price, kind: 'side' }));
  const total = lines.reduce((a, l) => a + l.sum, 0);
  return { lines, total };
}

function render(message) {
  const { lines, total } = summary();
  const full = state.stack.length >= MAX_LAYERS;
  const grew = lines.length > els.lines.children.length;

  els.lines.innerHTML = lines.map((l) => `<li class="line">
      ${l.fixed
        ? '<span class="line__minus line__minus--ghost" aria-hidden="true"></span>'
        : `<button class="line__minus" type="button" data-minus="${l.id}" data-kind="${l.kind}" aria-label="Remove one ${l.name}">−</button>`}
      <span class="line__name">${l.name}${l.n > 1 ? ` <b>×${l.n}</b>` : ''}</span>
      <span class="line__price">${money(l.sum)}</span>
    </li>`).join('');
  if (grew) els.lines.scrollTop = els.lines.scrollHeight;

  $$('[data-total]').forEach((el) => tween(el, total, money));
  tween($('[data-height]'), heightUnits * BRAND.bunCm, (v) => v.toFixed(1));
  tween($('[data-count]'), state.stack.length, (v) => `${Math.round(v)} / ${MAX_LAYERS}`);

  $$('[data-add]').forEach((b) => {
    const d = byId[b.dataset.add];
    const n = state.stack.filter((s) => s.id === d.id).length;
    b.querySelector('.tile__count').textContent = n;
    b.classList.toggle('has-count', n > 0);
    b.setAttribute('aria-disabled', String(full));
    b.setAttribute('aria-label', `Add ${d.name}, ${money(d.price)}. ${n} on the burger${full ? '. The burger is full' : ''}`);
  });
  $$('[data-side]').forEach((b) => {
    const s = sideById[b.dataset.side];
    const n = state.sides[s.id];
    b.querySelector('.tile__count').textContent = n;
    b.classList.toggle('has-count', n > 0);
    b.setAttribute('aria-label', `Add ${s.name}, ${money(s.price)}. ${n} in the order`);
    const fig = $(`[data-side-fig="${s.id}"]`);
    fig.classList.toggle('is-on', n > 0);
    fig.querySelector('figcaption').textContent = n > 1 ? `×${n}` : '';
  });

  els.burger.setAttribute('aria-label', `Your burger: ${state.stack.length} layer${state.stack.length === 1 ? '' : 's'}${state.crowned ? ', crowned' : ''}`);
  $$('[data-action="crown"]').forEach((b) => b.classList.toggle('is-done', state.crowned));

  if (message) els.last.textContent = message;
  else if (full) els.last.innerHTML = `<b>Tower's full.</b> ${MAX_LAYERS} layers is the house limit — crown it.`;
  else if (state.last) {
    const d = byId[state.last] || sideById[state.last];
    els.last.innerHTML = `<span class="last__tag">Just landed</span> <b>${d.name}</b> — ${d.desc}`;
  } else if (!els.last.textContent) els.last.textContent = 'Fresh bun. Start stacking.';
}

/* ---------- events ---------- */

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, a');
  if (!t) return;
  if (t.dataset.add) {
    if (t.getAttribute('aria-disabled') === 'true') {
      animate(t, [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 240 });
      return;
    }
    addLayer(t.dataset.add);
  } else if (t.dataset.side) setSide(t.dataset.side, 1);
  else if (t.dataset.minus) t.dataset.kind === 'side' ? setSide(t.dataset.minus, -1) : removeOneOf(t.dataset.minus);
  else if (t.dataset.uid) removeLayer(Number(t.dataset.uid));
  else if (t.dataset.action === 'crown') crown();
  else if (t.dataset.action === 'reset') reset();
  else if (t.dataset.action === 'close') { closeCard(); }
});

let resizeRaf;
addEventListener('resize', () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(layout);
});

/* ---------- boot ---------- */

fillBrand();
buildTray();
els.burger.append(probe);
els.stack.append(bunBottom, bunTop);
layout();
render();
seed();
