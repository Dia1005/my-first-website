'use strict';

/* =====================================================================
   CHRISTMAS DECORATIONS — on top of main.js, nothing in the burger
   depends on them. To go back to the plain look, remove this file and
   css/holiday.css from index.html.
   ===================================================================== */

const XMAS = {
  slogan: 'Собери, пока не стащили',
  sloganSaved: 'Спасён от зелёного воришки',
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
  bulbs: ['#ff3b30', '#ffd23f', '#3ddc84', '#7fd4ff', '#ff9f0a'],
  salute: ['#ffd23f', '#ffffff', '#ff4b3e', '#3ddc84', '#ffb55a'],
};

const SANTA_HAT = `
<svg class="santa-hat" viewBox="0 0 220 170" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="hat-red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f0423a"/><stop offset=".55" stop-color="#cf1d22"/><stop offset="1" stop-color="#8e0d14"/>
    </linearGradient>
    <radialGradient id="hat-fur" cx=".4" cy=".3" r=".8">
      <stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f3ede3"/><stop offset="1" stop-color="#d6cbbb"/>
    </radialGradient>
  </defs>
  <path fill="url(#hat-red)" d="M22 132 C30 70 74 22 128 18 C164 15 192 36 196 78 C182 58 162 50 146 58 C128 68 152 104 178 132 Z"/>
  <path fill="#000" opacity=".12" d="M128 18 C164 15 192 36 196 78 C182 58 162 50 146 58 C128 68 152 104 178 132 L150 132 C128 100 112 64 128 18 Z"/>
  <circle cx="196" cy="84" r="19" fill="url(#hat-fur)"/>
  <g fill="url(#hat-fur)">
    <rect x="8" y="118" width="190" height="38" rx="19"/>
    <circle cx="22" cy="126" r="12"/><circle cx="48" cy="121" r="12"/><circle cx="76" cy="119" r="12"/>
    <circle cx="104" cy="118" r="12"/><circle cx="132" cy="119" r="12"/><circle cx="160" cy="121" r="12"/><circle cx="184" cy="126" r="12"/>
    <circle cx="20" cy="148" r="11"/><circle cx="56" cy="152" r="11"/><circle cx="96" cy="153" r="11"/><circle cx="138" cy="152" r="11"/><circle cx="178" cy="148" r="11"/>
  </g>
</svg>`;

function burgerName(ids) {
  const c = { total: ids.length };
  ids.forEach(id => { c[id] = (c[id] || 0) + 1; });
  ['beef', 'chicken'].forEach(k => { c[k] = c[k] || 0; });
  const hit = XMAS.names.find(n => n.when(c));
  return hit.name.map(part => (typeof part === 'function' ? part(c) : part));
}

let prevCount = 0, prevCrowned = false;

function xmasUpdate({ layers, max, crowned }) {
  if (layers.length > prevCount) garlandChase();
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

/* ---------- the garland under the header ---------- */

function buildGarland() {
  const g = document.getElementById('garland');
  const W = document.documentElement.clientWidth;
  const phone = W <= 820;
  const sag = phone ? 18 : 34, y0 = 6, H = sag * 2 + 40;
  const swags = Math.max(2, Math.round(W / (phone ? 200 : 380)));
  const step = W / swags;
  let wire = '', bulbs = '', k = 0;
  for (let i = 0; i < swags; i++) {
    const x0 = i * step, x1 = x0 + step, xm = x0 + step / 2;
    wire += `M${x0.toFixed(1)} ${y0}Q${xm.toFixed(1)} ${y0 + sag * 2} ${x1.toFixed(1)} ${y0}`;
    const n = Math.max(3, Math.floor(step / (phone ? 36 : 44)));
    for (let j = 1; j < n; j++) {
      const t = j / n, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * xm + t * t * x1;
      const y = u * u * y0 + 2 * u * t * (y0 + sag * 2) + t * t * y0;
      const c = XMAS.bulbs[k % XMAS.bulbs.length];
      const r = (k % 2 ? 1 : -1) * (6 + (k * 7) % 9);
      bulbs += `<g class="bulb" style="--i:${k};--d:${((k * 0.37) % 2.4).toFixed(2)}s;color:${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})">
        <circle class="bulb-glow" cy="13" r="11"/><rect x="-3" y="0" width="6" height="6" rx="1.5" fill="#3a2a12"/><ellipse class="bulb-glass" cy="13" rx="5" ry="7.5"/></g>`;
      k++;
    }
  }
  g.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs><filter id="glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4"/></filter></defs>
    <path d="${wire}" fill="none" stroke="#14301c" stroke-width="2.2"/>
    <path d="${wire}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".8" transform="translate(0 -1)"/>
    ${bulbs}</svg>`;
}

function garlandChase() {
  const g = document.getElementById('garland');
  g.classList.remove('chase'); void g.offsetWidth; g.classList.add('chase');
  clearTimeout(garlandChase.t);
  garlandChase.t = setTimeout(() => g.classList.remove('chase'), 1600);
}

/* ---------- a burst of fireworks when the burger is crowned ---------- */

function salute(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const top = document.querySelector('.bun-top')?.getBoundingClientRect();
  if (!top) return;
  const cx = top.left + top.width * [0.15, 0.9, 0.5][n], cy = top.top - top.height * [0.5, 0.3, 1.1][n];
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

// where wall meets floor: the line the burger stands on
function xmasHorizon() {
  const stage = document.getElementById('stage');
  const r = stage.getBoundingClientRect();
  const floor = parseFloat(stage.style.getPropertyValue('--floor')) || 40;
  document.body.style.setProperty('--horizon', Math.round(r.bottom + scrollY - floor) + 'px');
}

function xmasInit() {
  document.getElementById('year').textContent = newYear().year;
  countdown();
  setInterval(countdown, 1000);
  buildGarland();
  let gr = 0;
  addEventListener('resize', () => { cancelAnimationFrame(gr); gr = requestAnimationFrame(buildGarland); });
  let raf = 0;
  new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(xmasHorizon); })
    .observe(document.getElementById('stage'));
  document.querySelector('.bun-top')?.insertAdjacentHTML('beforeend', SANTA_HAT);
  document.addEventListener('tallorder:update', e => xmasUpdate(e.detail));
  // main.js has already drawn the first state: catch up with it
  prevCount = live().length;
  xmasUpdate({ layers: live().map(s => s.id), max: MAX_LAYERS, crowned: state.crowned });
}

xmasInit();
