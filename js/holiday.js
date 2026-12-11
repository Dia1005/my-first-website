'use strict';

/* =====================================================================
   CHRISTMAS DECORATIONS — on top of main.js, nothing in the burger
   depends on them. To go back to the plain look, remove this file and
   css/holiday.css from index.html.
   ===================================================================== */

const XMAS = {
  slogan: 'Stack it before it gets stolen',
  sloganSaved: 'Saved from the green thief',
  // the name next to the burger: the first match wins
  names: [
    { when: c => c.total >= 9, name: ['Santa-sized', 'burger'] },
    { when: c => c.bacon, name: [c => (c.beef + c.chicken > 1 ? 'Double bacon' : 'Bacon'), 'burger'] },
    { when: c => c.egg, name: ['Christmas', 'morning'] },
    { when: c => c.chicken && c.beef, name: ['Surf & turf', 'sleigh'] },
    { when: c => c.chicken, name: ['Crispy', 'chicken'] },
    { when: c => c.beef > 1, name: ['Double', 'trouble'] },
    { when: c => c.beef, name: [c => (c.cheese ? 'Cheese' : 'Beef'), 'burger'] },
    { when: c => c.total, name: ['Garden', 'burger'] },
    { when: () => true, name: ['Just', 'the bun'] },
  ],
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

function xmasUpdate({ layers, max, crowned }) {
  const stage = document.getElementById('stage');
  // the thief creeps closer as the stack grows
  stage.style.setProperty('--greed', Math.min(layers.length / max, 1).toFixed(3));
  const [a, b] = burgerName(layers);
  document.getElementById('burger-name').innerHTML = `${a}<br>${b}`;
  document.getElementById('slogan').textContent = crowned ? XMAS.sloganSaved : XMAS.slogan;
}

// where wall meets floor: the line the burger stands on
function xmasHorizon() {
  const stage = document.getElementById('stage');
  const r = stage.getBoundingClientRect();
  const floor = parseFloat(stage.style.getPropertyValue('--floor')) || 40;
  document.body.style.setProperty('--horizon', Math.round(r.bottom + scrollY - floor) + 'px');
}

function xmasInit() {
  let raf = 0;
  new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(xmasHorizon); })
    .observe(document.getElementById('stage'));
  document.querySelector('.bun-top')?.insertAdjacentHTML('beforeend', SANTA_HAT);
  document.addEventListener('tallorder:update', e => xmasUpdate(e.detail));
  // main.js has already drawn the first state: catch up with it
  xmasUpdate({ layers: live().map(s => s.id), max: MAX_LAYERS, crowned: state.crowned });
}

xmasInit();
