'use strict';

/* =====================================================================
   CHRISTMAS DECORATIONS — on top of main.js, nothing in the burger
   depends on them. To go back to the plain look, remove this file and
   css/holiday.css from index.html.
   ===================================================================== */

const XMAS = {
  slogan: '★ С Новым годом ★',
  sloganSaved: '★ Спасён от воришки ★',
  countdown: 'До Нового года',
  happy: year => `С Новым ${year} годом!`,
  // the name next to the burger: the first match wins
  names: [
    { when: c => c.total >= 9, name: ['Бургер', 'размера Санты'] },
    { when: c => c.bacon, name: [c => (c.beef + c.chicken > 1 ? 'Двойной' : 'Бекон-'), c => (c.beef + c.chicken > 1 ? 'бекон' : 'бургер')] },
    { when: c => c.egg, name: ['Новогоднее', 'утро'] },
    { when: c => c.chicken && c.beef, name: ['Мясная', 'упряжка'] },
    { when: c => c.chicken, name: ['Хрустящий', 'цыплёнок'] },
    { when: c => c.beef > 1, name: ['Двойной', 'удар'] },
    { when: c => c.beef, name: [c => (c.cheese ? 'Чиз-' : 'Классический'), c => (c.cheese ? 'бургер' : 'бургер')] },
    { when: c => c.total, name: ['Овощной', 'бургер'] },
    { when: () => true, name: ['Только', 'булочка'] },
  ],
  salute: ['#f8d27c', '#ffffff', '#f0c463', '#ffe7a8', '#ff6b6b'],
};

// a faceted gold star: each arm is a light half and a dark half
function starSVG() {
  const pt = (r, a) => [50 + r * Math.sin(a), 52 - r * Math.cos(a)].map(v => v.toFixed(2)).join(' ');
  let faces = '';
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5, half = Math.PI / 5;
    faces += `<path fill="url(#st-l)" d="M50 52L${pt(48, a)}L${pt(19, a - half)}Z"/>`;
    faces += `<path fill="url(#st-d)" d="M50 52L${pt(48, a)}L${pt(19, a + half)}Z"/>`;
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="st-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1bd"/><stop offset="1" stop-color="#e6b552"/></linearGradient>
    <linearGradient id="st-d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9a23e"/><stop offset="1" stop-color="#8f6420"/></linearGradient>
  </defs>${faces}</svg>`;
}

function burgerName(ids) {
  const c = { total: ids.length };
  ids.forEach(id => { c[id] = (c[id] || 0) + 1; });
  ['beef', 'chicken'].forEach(k => { c[k] = c[k] || 0; });
  const hit = XMAS.names.find(n => n.when(c));
  return hit.name.map(part => (typeof part === 'function' ? part(c) : part));
}

let prevCount = 0, prevCrowned = false;

function xmasUpdate({ layers, max, crowned }) {
  if (layers.length > prevCount) setTimeout(starPing, 330);   // when the layer hits the stack
  if (crowned && !prevCrowned) { setTimeout(() => salute(0), 320); setTimeout(() => salute(1), 700); setTimeout(() => salute(2), 1050); }
  prevCount = layers.length; prevCrowned = crowned;
  const stage = document.getElementById('stage');
  // the thief creeps closer as the stack grows
  stage.style.setProperty('--greed', Math.min(layers.length / max, 1).toFixed(3));
  const [a, b] = burgerName(layers);
  document.getElementById('burger-name').innerHTML = `${a}<br>${b}`;
  document.getElementById('slogan').textContent = crowned ? XMAS.sloganSaved : XMAS.slogan;
}

/* ---------- New Year: the year on the wall and the countdown ---------- */

function newYear() {
  const now = new Date();
  // the first two weeks of January still count as the holidays
  const justPassed = now.getMonth() === 0 && now.getDate() <= 14;
  const year = justPassed ? now.getFullYear() : now.getFullYear() + 1;
  return { now, year, target: new Date(year, 0, 1), justPassed };
}

function countdown() {
  const { now, year, target, justPassed } = newYear();
  const el = document.getElementById('countdown');
  const ms = target - now;
  if (justPassed || ms <= 0) { el.innerHTML = `<span class="cd-label">${XMAS.happy(year)}</span>`; return; }
  const t = Math.floor(ms / 1000);
  const parts = [[Math.floor(t / 86400), 'дн'], [Math.floor(t / 3600) % 24, 'ч'], [Math.floor(t / 60) % 60, 'мин'], [t % 60, 'сек']];
  el.innerHTML = `<span class="cd-label">${XMAS.countdown}</span>` +
    parts.map(([n, u], i) => `<span class="cd-n${i === 3 ? ' cd-sec' : ''}"><b>${String(n).padStart(2, '0')}</b><i>${u}</i></span>`).join('');
  el.setAttribute('aria-label', `${XMAS.countdown}: ${parts.map(([n, u]) => n + ' ' + u).join(' ')}`);
}

/* ---------- the star winks when a layer lands ---------- */

function starPing() {
  const st = document.getElementById('tree-star');
  if (state.crowned) return;
  st.classList.remove('ping'); void st.offsetWidth; st.classList.add('ping');
}

/* ---------- a burst of fireworks when the burger is crowned ---------- */

function salute(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const st = document.getElementById('tree-star').getBoundingClientRect();
  const cx = st.left + st.width / 2 + [0, -120, 120][n], cy = st.top + st.height / 2 + [0, 70, 70][n];
  const box = document.createElement('div');
  box.className = 'salute';
  box.setAttribute('aria-hidden', 'true');
  document.body.append(box);
  const count = 46;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('i');
    const star = i % 6 === 0;
    p.className = star ? 'spark star' : 'spark';
    if (star) p.textContent = '✦';
    p.style.left = cx + 'px'; p.style.top = cy + 'px';
    p.style.color = XMAS.salute[i % XMAS.salute.length];
    box.append(p);
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.2;
    const r = 130 + Math.random() * 130;
    const dx = Math.cos(a) * r, dy = Math.sin(a) * r;
    p.animate([
      { transform: 'translate(-50%, -50%) scale(.6)', opacity: 1 },
      { transform: `translate(calc(${dx * 0.8}px - 50%), calc(${dy * 0.8}px - 50%)) scale(1)`, opacity: 1, offset: 0.45 },
      { transform: `translate(calc(${dx}px - 50%), calc(${dy + 70}px - 50%)) scale(.5)`, opacity: 0 },
    ], { duration: 1400 + Math.random() * 500, easing: 'cubic-bezier(.1, .8, .3, 1)', fill: 'forwards' });
  }
  setTimeout(() => box.remove(), 2000);
}

// where the red paper meets the floor: the bottom of the tree
function xmasHorizon() {
  const tree = document.querySelector('.tree');
  document.body.style.setProperty('--horizon', Math.round(tree.getBoundingClientRect().bottom + scrollY) + 'px');
}

// the red line sits on the floor under the burger on a phone, and under the tray on a computer
function placeSlogan() {
  const sl = document.getElementById('slogan');
  const wide = matchMedia('(min-width: 821px)').matches;
  const home = wide ? document.getElementById('tray') : document.getElementById('stage');
  if (sl.parentElement !== home) home.append(sl);
}

function xmasInit() {
  placeSlogan();
  matchMedia('(min-width: 821px)').addEventListener('change', placeSlogan);
  countdown();
  setInterval(countdown, 1000);
  let raf = 0;
  new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(xmasHorizon); })
    .observe(document.getElementById('stage'));
  document.getElementById('tree-star').innerHTML = starSVG();
  document.addEventListener('tallorder:update', e => xmasUpdate(e.detail));
  // main.js has already drawn the first state: catch up with it
  prevCount = live().length;
  xmasUpdate({ layers: live().map(s => s.id), max: MAX_LAYERS, crowned: state.crowned });
}

xmasInit();
