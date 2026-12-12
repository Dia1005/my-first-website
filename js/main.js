'use strict';

/* =====================================================================
   CONTENT — change the place here, the mechanics below stay the same.

   Layer numbers, all relative to the bun:
     w      width, 1 = bun width
     ratio  picture height ÷ picture width
     rise   share of its own height the layer adds to the stack
     sink   share of its own height it sinks into the layer below
   ===================================================================== */

const BRAND = {
  name: 'SMASHBUR',
  logo: ['SMASH', 'BUR'],              // the wordmark: first part in the text colour, the second in the accent
  kicker: 'Новогоднее меню · с 11 до 23',
  title: ['Собери', 'свой', 'бургер.'],
  lede: 'Выбирайте слои, пока до них не добрался кто-то зелёный и ворчливый. Мы пожарим, соберём и отдадим примерно через 12 минут.',
  howTo: 'Нажмите на слой внизу — он упадёт на булку. Нажмите на слой в бургере, чтобы снять его.',
  ready: 'примерно через 12 минут',
  currency: '$',
  orderNo: 42,
  cta: { label: 'Забронировать стол', short: 'Бронь', href: 'tel:+10000000000' }, // put your booking link or phone here
  cardTitle: ['Спасён от', 'воришки.'],                   // order card heading: plain, then italic
};

const NAV = [
  { label: 'Меню', href: '#tray' },
  { label: 'Гриль', href: '#build' },
  { label: 'Адрес', href: '#' },
  { label: 'Заказ', href: '#receipt' },
];

const BUN = {
  name: 'Булочка бриошь',
  price: 3,
  bottom: { img: 'img/bun-bottom.webp', w: 1,    ratio: 0.268, rise: 0.78, sink: 0 },
  top:    { img: 'img/bun-top.webp',    w: 1.02, ratio: 0.391, rise: 0.96, sink: 0.10 },
};

// numbers follow the guide's table: thick layers rise a lot, cheese and sauce hang
const LAYERS = [
  { id: 'beef',    name: 'Говяжья котлета', desc: 'Мраморная говядина, жарим на открытом огне.', price: 4.5, img: 'img/beef.webp',    w: 1.02, ratio: 0.349, rise: 0.58, sink: 0.16 },
  { id: 'chicken', name: 'Хрустящая курица', desc: 'Бедро в пахте, двойная панировка, громкий хруст.', price: 4.5, img: 'img/chicken.webp', w: 1.04, ratio: 0.297, rise: 0.56, sink: 0.18 },
  { id: 'cheese',  name: 'Чеддер',         desc: 'Выдержанный, тает и свисает по краям.',      price: 1,   img: 'img/cheese.webp',  w: 1.04, ratio: 0.378, rise: 0.18, sink: 0.60 },
  { id: 'bacon',   name: 'Бекон',          desc: 'Копчёный на яблоне, хрустящий до треска.',   price: 2,   img: 'img/bacon.webp',   w: 1.02, ratio: 0.213, rise: 0.40, sink: 0.38 },
  { id: 'lettuce', name: 'Салат',          desc: 'Кудрявый лист, ледяной и хрусткий.',         price: 0.5, img: 'img/lettuce.webp', w: 1.08, ratio: 0.238, rise: 0.34, sink: 0.42 },
  { id: 'tomato',  name: 'Томат',          desc: 'Три толстых ломтика, соль и перец.',         price: 0.5, img: 'img/tomato.webp',  w: 1.00, ratio: 0.268, rise: 0.36, sink: 0.40 },
  { id: 'onion',   name: 'Красный лук',    desc: 'Сырые кольца — для смелых.',                 price: 0.5, img: 'img/onion.webp',   w: 0.98, ratio: 0.199, rise: 0.32, sink: 0.45 },
  { id: 'pickles', name: 'Огурчики',       desc: 'Свои, маринованные, рифлёной нарезкой.',     price: 0.5, img: 'img/pickles.webp', w: 0.96, ratio: 0.169, rise: 0.34, sink: 0.42 },
  { id: 'egg',     name: 'Яичница',        desc: 'Глазунья с жидким желтком. Берите салфетки.', price: 1.5, img: 'img/egg.webp',     w: 1.04, ratio: 0.228, rise: 0.34, sink: 0.40 },
  { id: 'sauce',   name: 'Фирменный соус', desc: 'Дымный, перечный, с кислинкой. Рецепт не скажем.', price: 0.5, img: 'img/sauce.webp',   w: 1.00, ratio: 0.282, rise: 0.18, sink: 0.60 },
];

const SIDES = [
  { id: 'fries', name: 'Картошка фри',  desc: 'С кожурой, двойная обжарка, морская соль.', price: 3.5, img: 'img/fries.webp', ratio: 1.267, w: 0.34 },
  { id: 'shake', name: 'Ванильный шейк', desc: 'Взбиваем при вас, сверху сливки.',      price: 5,   img: 'img/shake.webp', ratio: 2.682, w: 0.2 },
];

const START = [];                   // layers on the bun at load, bottom to top: empty = just the bun

const MAX_LAYERS = 12;

const MAX_SAME = 2;                 // no more than two of the same layer

const BUN_CM = 11;                  // real bun width, for the ruler and the receipt

/* =====================================================================
   MECHANICS
   ===================================================================== */

const HOVER_GAP = 0.08;     // extra float of the top bun above the top layer, in bun widths
const LAND_MS = 330;        // when a dropped layer hits the stack (drop lasts 0.52 s)
const LEAVE_MS = 340;
const TWEEN_MS = 420;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const BY_ID = Object.fromEntries([...LAYERS, ...SIDES].map(x => [x.id, x]));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => motion.matches;
const money = n => BRAND.currency + n.toFixed(2);
const cmText = v => v.toFixed(1).replace('.', ',');
// 1 слой, 2 слоя, 5 слоёв
const plural = (n, [one, few, many]) => {
  const a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const orderLabel = () => 'Заказ № ' + String(state.orderNo).padStart(3, '0');

const state = {
  stack: [],                 // live layers, bottom to top: [{ uid, id }]
  sides: new Set(),
  crowned: false,
  orderNo: BRAND.orderNo,
};
let uidSeq = 0;
let cardTimer = 0;
let lastFocus = null;

const stage = $('#stage');
const stackEl = $('#stack');
const pieces = new Map();    // uid | 'bottom' | 'top' → element
let skewer = null;

const live = () => state.stack;    // what goes to your kitchen: layers bottom to top

/* ---------- static content ---------- */

// the mark: a smashed burger, squinting because it is being smashed
const LOGO_MARK = `<svg class="logo-mark" viewBox="0 0 64 54" aria-hidden="true" focusable="false"><g class="logo-bang" stroke="#f0c463" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M12 8.5l4 5"/><path d="M32 2.5v6.5"/><path d="M52 8.5l-4 5"/></g><path fill="#e9a03a" d="M9 29c0-9 10.5-13 23-13s23 4 23 13z"/><path fill="#fff" opacity=".25" d="M14 24.5c2.2-4.4 8-6.6 14-7.2-6 1.6-10.2 3.8-12.2 7.6z"/><g fill="#fff6dd"><ellipse cx="20" cy="22.5" rx="1.5" ry=".9"/><ellipse cx="32" cy="19.6" rx="1.5" ry=".9"/><ellipse cx="44" cy="22.5" rx="1.5" ry=".9"/></g><g stroke="#5a2a12" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M23.5 22.8l3.6 2-3.6 2"/><path d="M40.5 22.8l-3.6 2 3.6 2"/></g><g fill="#ff8f7a" opacity=".55"><ellipse cx="20.5" cy="27" rx="2.4" ry="1.1"/><ellipse cx="43.5" cy="27" rx="2.4" ry="1.1"/></g><path fill="#6b3418" d="M2.0 30.2L4.6 30.8L7.2 30.3L9.8 30.9L12.4 30.6L15.0 30.8L17.6 30.6L20.2 30.7L22.8 30.6L25.4 30.7L28.0 30.9L30.6 30.4L33.2 30.9L35.8 30.4L38.4 30.7L41.0 30.6L43.6 30.9L46.2 30.7L48.8 30.7L51.4 30.9L54.0 30.4L56.6 30.9L59.2 30.6L61.8 30.2L61.8 38.1L59.2 39.8L56.6 39.9L54.0 38.4L51.4 37.6L48.8 37.0L46.2 36.8L43.6 37.9L41.0 36.9L38.4 37.3L35.8 36.8L33.2 37.1L30.6 37.9L28.0 36.6L25.4 37.2L22.8 36.7L20.2 36.8L17.6 36.6L15.0 37.6L12.4 37.1L9.8 39.8L7.2 38.8L4.6 38.1L2.0 39.0Z"/><path fill="#ffc93c" d="M8 29h48v3h-5.5c-1.1 0-1.3 5.2-3.1 5.2s-2-5.2-3.1-5.2H24c-1.1 0-1.4 3.6-3 3.6s-1.8-3.6-2.9-3.6H8z"/><path fill="#e39a3c" d="M9 38h46v5.6c0 3.2-3 5.4-6.2 5.4H15.2C12 49 9 46.8 9 43.6z"/></svg>`;

function logoHTML() {
  const [a, b] = BRAND.logo;
  return `${LOGO_MARK}<span class="logo-word"><b>${a}</b><em>${b}</em></span>`;
}

function fillContent() {
  $$('.logo').forEach(l => { l.innerHTML = logoHTML(); });
  $('#nav').innerHTML = NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
  const cta = $('#cta');
  cta.innerHTML = `<span class="cta-long">${BRAND.cta.label}</span><span class="cta-short">${BRAND.cta.short}</span>`;
  cta.setAttribute('aria-label', BRAND.cta.label);
  cta.href = BRAND.cta.href;
  $('#kicker').textContent = BRAND.kicker;
  const [a, em, b] = BRAND.title;
  $('#title').innerHTML = `${a} <br><em>${em}</em> ${b}`;
  $('#lede').textContent = BRAND.lede;
  setNote('Как это работает', BRAND.howTo);
  $('#bill-order').textContent = orderLabel() + ' · с собой';

  const tile = (x, kind) => `
    <div class="tile-wrap">
      <button class="tile" type="button" data-${kind}="${x.id}" title="${x.desc}">
        <span class="tile-img"><img src="${x.img}" alt="" width="1200" height="${Math.round(1200 * x.ratio)}" decoding="async"></span>
        <span class="tile-name">${x.name}</span>
        <span class="tile-price">${money(x.price)}</span>
        <span class="tile-badge" aria-hidden="true"></span>
      </button>
      <button class="tile-minus" type="button" data-minus="${x.id}" aria-label="Убрать: ${x.name}" hidden>−</button>
    </div>`;
  $('#tray-in').innerHTML =
    LAYERS.map(l => tile(l, 'layer')).join('') +
    `<span class="tray-div" role="separator" aria-label="Гарниры"></span>` +
    SIDES.map(s => tile(s, 'side')).join('');

  pieces.set('bottom', makePiece(BUN.bottom.img, 'bun', 'div'));
  pieces.set('top', makePiece(BUN.top.img, 'bun bun-top', 'div'));
  stackEl.append(pieces.get('bottom'), pieces.get('top'));

  $('#sides-out').innerHTML = SIDES.map(s =>
    `<img class="side-out" data-out="${s.id}" src="${s.img}" alt="" style="--sw:${s.w}">`).join('');
}

function makePiece(src, cls, tag = 'button') {
  const el = document.createElement(tag);
  el.className = 'to-piece ' + cls;
  if (tag === 'button') el.type = 'button';
  const img = document.createElement('img');
  img.src = src; img.alt = ''; img.draggable = false; img.decoding = 'async';
  el.append(img);
  return el;
}

/* ---------- the tower: one function, one running top ---------- */

function computeLayout() {
  const out = [];
  const bb = BUN.bottom;
  out.push({ key: 'bottom', w: bb.w, b: 0 });
  let top = bb.w * bb.ratio * bb.rise;              // top of the bottom bun

  let overhang = 0;                                 // how far the top layer's picture rises above the line
  live().forEach(({ uid, id }) => {
    const d = BY_ID[id];
    const h = d.w * d.ratio;                        // layer height in bun widths
    const b = top - d.sink * h;                     // sits a little below the top…
    out.push({ key: uid, w: d.w, b });
    top += d.rise * h;                              // …and raises it
    overhang = Math.max(0, b + h - top);
  });

  const tb = BUN.top;
  const th = tb.w * tb.ratio;
  const seated = top - tb.sink * th;
  const topB = state.crowned ? seated : Math.max(seated, top + overhang * 0.55 - th * 0.1) + HOVER_GAP;
  out.push({ key: 'top', w: tb.w, b: topB });
  out.forEach((p, i) => { p.z = i + 1; });

  return {
    items: out,
    height: seated + th * tb.rise,     // finished burger, in bun widths
    extent: topB + th,                 // what has to fit on screen right now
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
    skewer.style.zIndex = L.items.length - 1;      // under the top bun: the stick shows above it
  }
  stackEl.style.setProperty('--h', L.height.toFixed(4));
  stage.style.setProperty('--H', Math.max(L.extent + (state.crowned ? 0.42 : 0.12), 1.3).toFixed(3));
  tween($('#ruler-label'), L.height * BUN_CM, v => cmText(v) + ' см');
  fit();
  return L;
}

// --W = min(--W0, --stageH / --H); --W is an @property, so the burger shrinks smoothly
function fit() {
  const r = stage.getBoundingClientRect();
  if (!r.width) return;
  const k = parseFloat(getComputedStyle(stage).getPropertyValue('--floor-k')) || 0.08;   // room under the burger, share of the stage
  const floor = Math.max(18, r.height * k);
  stage.style.setProperty('--floor', floor.toFixed(1) + 'px');
  stage.style.setProperty('--stageH', (r.height - floor - 18).toFixed(1) + 'px');
  stage.style.setProperty('--W0', Math.min(r.width / 1.95, 360).toFixed(1) + 'px');
}

/* ---------- actions ---------- */

function locked(el) {
  if (!state.crowned) return false;
  nudge(el);
  setNote('Уже готово', 'Этот бургер уже на гриле. Нажмите «Ещё один», чтобы собрать новый.');
  return true;
}

function addLayer(id, { quiet = false } = {}) {
  const tileEl = $(`.tile[data-layer="${id}"]`);
  if (locked(tileEl)) return;
  if (live().length >= MAX_LAYERS) {
    setNote('Уже двенадцать', 'Мы высокие, но не безрассудные. Снимите слой, чтобы добавить другой.');
    nudge(tileEl);
    return;
  }
  if (live().filter(s => s.id === id).length >= MAX_SAME) {
    setNote('Два — это предел', `Не больше ${MAX_SAME} × «${BY_ID[id].name}» в одном бургере.`);
    nudge(tileEl);
    return;
  }
  const uid = 'l' + (++uidSeq);
  state.stack.push({ uid, id });
  const d = BY_ID[id];
  const el = makePiece(d.img, 'layer');
  el.dataset.uid = uid;
  pieces.set(uid, el);
  stackEl.append(el);
  layout();

  if (!reduced()) {
    // the animation lives on the <img>, the position on the button: they never fight over transform
    const img = el.firstChild;
    img.style.setProperty('--tilt', ((Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 8)).toFixed(1) + 'deg');
    img.classList.add('dropping');
    img.addEventListener('animationend', () => img.classList.remove('dropping'), { once: true });
    setTimeout(() => squash(1), LAND_MS);
  }
  if (!quiet) setNote('Добавили · ' + d.name, d.desc);
  update();
}

function removeLayer(uid, { force = false } = {}) {
  if (state.crowned && !force) return -1;
  const i = state.stack.findIndex(s => s.uid === uid);
  if (i < 0) return -1;
  const { id } = state.stack[i];
  state.stack.splice(i, 1);                 // out of the maths at once, so the layers above settle now
  const el = pieces.get(uid);
  pieces.delete(uid);
  if (el) {
    el.disabled = true;
    el.classList.add('leaving');
    el.removeAttribute('aria-label');
    if (reduced()) el.remove();
    else {
      el.firstChild.animate([
        { transform: 'none', opacity: 1 },
        { transform: 'translateX(120%) rotate(16deg)', opacity: 0 },
      ], { duration: LEAVE_MS, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
      setTimeout(() => el.remove(), LEAVE_MS);
    }
  }
  layout();
  setNote('Сняли · ' + BY_ID[id].name, live().length ? 'Всё, что выше, опустилось на место.' : 'Осталась одна булочка. Смело.');
  update();
  return i;
}

function removeOne(id) {
  if (state.crowned) return;
  if (state.sides.has(id)) { toggleSide(id); return; }
  for (let i = state.stack.length - 1; i >= 0; i--) {
    if (state.stack[i].id === id) { removeLayer(state.stack[i].uid); return; }
  }
}

function toggleSide(id) {
  const tileEl = $(`.tile[data-side="${id}"]`);
  if (locked(tileEl)) return;
  const s = BY_ID[id];
  const out = $(`[data-out="${id}"]`);
  if (state.sides.has(id)) {
    state.sides.delete(id);
    out.classList.remove('is-on');
    setNote('Убрали · ' + s.name, 'Передумали? Нажмите ещё раз.');
  } else {
    state.sides.add(id);
    out.classList.add('is-on');
    setNote('Гарнир · ' + s.name, s.desc);
  }
  pop(tileEl);
  update();
}

function squash(strength = 1) {
  $$('.top .logo-mark').forEach(m => m.animate([
    { transform: 'none' }, { transform: `scale(${1 + 0.12 * strength}, ${1 - 0.22 * strength})` }, { transform: 'none' },
  ], { duration: 360, easing: 'ease-out' }));
  if (reduced()) return;
  const x = 0.025 * strength, y = 0.05 * strength;
  stackEl.animate([
    { transform: 'scale(1, 1)' },
    { transform: `scale(${1 + x}, ${1 - y})`, offset: 0.35 },
    { transform: `scale(${1 - x / 3}, ${1 + y * 0.3})`, offset: 0.7 },
    { transform: 'scale(1, 1)' },
  ], { duration: 360, easing: 'ease-out' });
}

function crown() {
  if (state.crowned) { buildAnother(); return; }
  if (!live().length) {
    setNote('Пока нечего накрывать', 'Сначала выберите слой внизу.');
    return;
  }
  state.crowned = true;
  stage.classList.add('is-crowned');
  document.body.classList.add('is-crowned');
  skewer = document.createElement('div');
  skewer.className = 'skewer';
  skewer.setAttribute('aria-hidden', 'true');
  skewer.innerHTML = '<span class="skewer-flag"></span>';
  stackEl.append(skewer);
  layout();
  setTimeout(() => squash(1), 300);
  setTimeout(() => squash(0.45), 760);
  setNote('Накрыли', `${live().length} ${plural(live().length, ['слой', 'слоя', 'слоёв'])} под булкой — отправляем на гриль.`);
  update();
  clearTimeout(cardTimer);
  cardTimer = setTimeout(openCard, 1500);
  // To receive real orders, send them from here: live() holds the layers bottom to top, state.sides the sides.
}

function clearAll() {
  closeCard(false);
  clearTimeout(cardTimer);
  state.crowned = false;
  stage.classList.remove('is-crowned');
  document.body.classList.remove('is-crowned');
  if (skewer) { skewer.remove(); skewer = null; }
  for (const { uid } of [...state.stack]) removeLayer(uid, { force: true });
  state.sides.clear();
  $$('.side-out').forEach(o => o.classList.remove('is-on'));
  update();
}

function reset() {
  clearAll();
  dropStart(reduced() ? 0 : LEAVE_MS + 60);
}

function buildAnother() {
  clearAll();
  state.orderNo++;
  $('#bill-order').textContent = orderLabel() + ' · с собой';
  dropStart(reduced() ? 0 : LEAVE_MS + 60);
}

function dropStart(delay = 0) {
  const gap = reduced() ? 0 : 180;
  START.forEach((id, k) => {
    const run = () => addLayer(id, { quiet: true });
    if (!delay && !gap) run(); else setTimeout(run, delay + k * gap);
  });
  const done = () => setNote('Как это работает', BRAND.howTo);
  if (!START.length) { done(); return; }
  if (!delay && !gap) done(); else setTimeout(done, delay + START.length * gap);
}

/* ---------- views ---------- */

function totals() {
  const counts = {};
  live().forEach(({ id }) => { counts[id] = (counts[id] || 0) + 1; });
  const lines = [{ id: 'bun', name: BUN.name, n: 1, price: BUN.price, fixed: true }];
  // one line per kind of layer, in the order they first went on
  [...new Set(live().map(s => s.id))].forEach(id => lines.push({ id, name: BY_ID[id].name, n: counts[id], price: BY_ID[id].price * counts[id] }));
  SIDES.forEach(s => { if (state.sides.has(s.id)) lines.push({ id: s.id, name: s.name, n: 1, price: s.price }); });
  return { lines, counts, total: lines.reduce((a, l) => a + l.price, 0) };
}

function update() {
  const { lines, counts, total } = totals();
  const cm = computeLayout().height * BUN_CM;

  const focusedMinus = document.activeElement?.closest?.('.minus')?.dataset.id;
  $('#lines').innerHTML = lines.map(l => `
    <li>
      <span class="ln-name">${l.name}${l.n > 1 ? ` <i>×${l.n}</i>` : ''}</span>
      ${l.fixed ? '<span></span>'
                : `<button class="minus" type="button" data-id="${l.id}" aria-label="Убрать: ${l.name}"${state.crowned ? ' aria-disabled="true"' : ''}>−</button>`}
      <span class="ln-price">${money(l.price)}</span>
    </li>`).join('');
  if (focusedMinus) ($(`.minus[data-id="${focusedMinus}"]`) || $('.btn-crown'))?.focus();

  $$('.js-total').forEach(el => tween(el, total, money));
  $$('.js-height').forEach(el => tween(el, cm, cmText));

  const full = live().length >= MAX_LAYERS;
  $$('.tile[data-layer]').forEach(t => {
    const d = BY_ID[t.dataset.layer];
    const n = counts[d.id] || 0;
    const maxed = n >= MAX_SAME;
    t.querySelector('.tile-badge').textContent = n || '';
    t.classList.toggle('is-on', n > 0);
    t.classList.toggle('is-off', full || maxed || state.crowned);
    t.setAttribute('aria-disabled', full || maxed || state.crowned);
    t.setAttribute('aria-label', `Добавить: ${d.name}, ${money(d.price)}${n ? `, в бургере ${n}` : ''}${maxed ? `, больше ${MAX_SAME} нельзя` : ''}`);
    t.nextElementSibling.hidden = !n || state.crowned;
  });
  $$('.tile[data-side]').forEach(t => {
    const s = BY_ID[t.dataset.side];
    const on = state.sides.has(s.id);
    t.querySelector('.tile-badge').textContent = on ? '✓' : '';
    t.classList.toggle('is-on', on);
    t.classList.toggle('is-off', state.crowned);
    t.setAttribute('aria-disabled', state.crowned);
    t.setAttribute('aria-pressed', on);
    t.setAttribute('aria-label', `${s.name} к бургеру, ${money(s.price)}`);
    t.nextElementSibling.hidden = !on || state.crowned;
  });
  $$('[data-act="crown"]').forEach(b => {
    b.textContent = state.crowned ? 'Ещё один' : 'Накрыть ↓';
    b.setAttribute('aria-disabled', !state.crowned && !live().length);
  });
  labelLayers();
  // seasonal decorations (js/holiday.js) listen to this; the burger works without them
  document.dispatchEvent(new CustomEvent('tallorder:update', {
    detail: { layers: live().map(s => s.id), max: MAX_LAYERS, crowned: state.crowned },
  }));
}

function labelLayers() {
  const n = live().length;
  live().forEach(({ uid, id }, i) => {
    const el = pieces.get(uid);
    if (!el) return;
    el.setAttribute('aria-label', `Снять: ${BY_ID[id].name}, слой ${i + 1} из ${n}`);
    el.setAttribute('aria-disabled', state.crowned);
  });
}

function setNote(label, text) {
  const note = $('#note');
  note.innerHTML = '<span></span><b></b>';
  note.firstChild.textContent = label;
  note.lastChild.textContent = text;
}

// numbers roll to the new value instead of jumping
function tween(el, target, fmt) {
  cancelAnimationFrame(el._raf);
  const start = el._cur ?? target;
  if (reduced() || start === target) { el._cur = target; el.textContent = fmt(target); return; }
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / TWEEN_MS);
    el._cur = start + (target - start) * (1 - Math.pow(1 - k, 3));
    el.textContent = fmt(el._cur);
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

function pop(el) {
  if (!el || reduced()) return;
  el.animate([{ transform: 'scale(1)' }, { transform: 'scale(.92)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
}
function nudge(el) {
  if (!el || reduced()) return;
  el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 300 });
}

/* ---------- order card ---------- */

function openCard() {
  if (!state.crowned) return;
  const { lines, total } = totals();
  const kinds = new Set(live().map(s => s.id)).size;
  const cm = computeLayout().height * BUN_CM;
  $('#card').innerHTML = `
    <p class="card-kicker">${orderLabel()}</p>
    <h2 id="card-title">${BRAND.cardTitle[0]} <em>${BRAND.cardTitle[1]}</em></h2>
    <p class="card-sub">${kinds} ${plural(kinds, ['вид', 'вида', 'видов'])} слоёв, ${cmText(cm)} см в высоту, ${money(total)}. Заберите ${BRAND.ready}.</p>
    <ul class="card-lines">${lines.map(l => `<li><span>${l.name}${l.n > 1 ? ' ×' + l.n : ''}</span><span>${money(l.price)}</span></li>`).join('')}</ul>
    <button class="btn btn-tomato" type="button" data-card="again">Собрать ещё один</button>
    <button class="btn btn-line" type="button" data-card="close">Закрыть</button>`;
  lastFocus = document.activeElement;
  const ov = $('#overlay');
  ov.hidden = false;
  requestAnimationFrame(() => ov.classList.add('is-open'));
  document.body.classList.add('modal-open');
  $('[data-card="again"]').focus();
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
  $('#tray-in').addEventListener('click', e => {
    const m = e.target.closest('.tile-minus');
    if (m) {
      const wrap = m.parentElement;
      removeOne(m.dataset.minus);
      if (m.hidden) wrap.querySelector('.tile').focus();   // last one gone: keep focus on the tile
      return;
    }
    const t = e.target.closest('.tile');
    if (!t) return;
    if (t.dataset.layer) { if (!state.crowned) pop(t); addLayer(t.dataset.layer); }
    else if (t.dataset.side) toggleSide(t.dataset.side);
  });

  stackEl.addEventListener('click', e => {
    const el = e.target.closest('.layer');
    if (!el || el.classList.contains('leaving') || state.crowned) return;
    const hadFocus = document.activeElement === el;
    const i = removeLayer(el.dataset.uid);
    if (hadFocus && i >= 0) {
      const next = live()[Math.min(i, live().length - 1)];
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

  const ov = $('#overlay');
  ov.addEventListener('click', e => {
    if (e.target === ov) return closeCard();
    const a = e.target.closest('[data-card]')?.dataset.card;
    if (a === 'close') closeCard();
    if (a === 'again') { buildAnother(); $('.tile[data-layer]')?.focus(); }
  });

  document.addEventListener('keydown', e => {
    if (ov.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeCard(); }
    if (e.key === 'Tab') {               // keep focus inside the card
      const f = $$('button', ov);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let raf = 0;
  new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); }).observe(stage);
}

fillContent();
bind();
layout();
update();
dropStart(reduced() ? 0 : 350);
