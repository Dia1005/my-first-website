/**
 * The living figure behind the site (components/effects/LivingFigure.astro).
 *
 * Everything here moves the way a body does: nothing jumps to a value, everything eases
 * toward it with a little inertia.
 * - Breath: one slow rhythm (inhale ~2.6 s, longer exhale ~3.8 s), the same as --breath.
 * - Presence: sections say how visible the figure should be under them (data-figure="0…1");
 *   the figure fades toward that value as you scroll, never switches.
 * - Drift: the figure rises a little over the length of the page, like a head following you.
 * - Effort: scrolling quickly makes it draw a slightly deeper breath, then settle.
 */

const BREATH = 6400;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const breathAt = (now: number) => {
  const ph = (now % BREATH) / BREATH;
  return ph < 0.4 ? ease(ph / 0.4) : 1 - ease((ph - 0.4) / 0.6);
};
/** Frame-rate independent approach toward a target with time constant tau (ms). */
const approach = (cur: number, target: number, dt: number, tau: number) => cur + (target - cur) * (1 - Math.exp(-dt / tau));

export function mountLivingFigure(root: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const video = root.querySelector('video');
  if (!video) return;

  // ---- Source: one loop for landscape screens, one for portrait; swapped with a fade ----
  const mq = window.matchMedia(root.dataset.portrait || '(max-width: 767px)');
  const srcFor = () => (mq.matches ? video.dataset.portraitSrc : video.dataset.landscape) || '';
  let swapTimer = 0;
  const load = () => {
    const next = srcFor();
    if (!next || video.getAttribute('src') === next) return;
    video.src = next;
    video.load();
    video.play().catch(() => {});
  };
  video.addEventListener('playing', () => root.classList.add('is-playing'));
  mq.addEventListener('change', () => {
    root.classList.remove('is-playing'); // the still (matching the new screen) shows through
    clearTimeout(swapTimer);
    swapTimer = window.setTimeout(load, 900);
  });
  load();
  // iOS may refuse autoplay until the first touch; try again then.
  const nudge = () => { if (video.paused) video.play().catch(() => {}); };
  window.addEventListener('touchstart', nudge, { passive: true, once: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) nudge(); });

  // ---- Presence: weighted by how much of each marked section sits in the middle of the view ----
  const zones = [...document.querySelectorAll<HTMLElement>('[data-figure]')].map((el) => ({ el, v: Number(el.dataset.figure) || 0 }));
  const DEFAULT = 0.35;
  const presenceTarget = () => {
    const h = window.innerHeight;
    const a = h * 0.3, b = h * 0.7;
    let w = 0, sum = 0;
    for (const z of zones) {
      const r = z.el.getBoundingClientRect();
      const o = Math.max(0, Math.min(b, r.bottom) - Math.max(a, r.top));
      if (o > 0) { w += o; sum += o * z.v; }
    }
    const band = b - a;
    return w ? (sum + DEFAULT * Math.max(0, band - w)) / Math.max(band, w) : DEFAULT;
  };

  // ---- Loop ----
  let presence = presenceTarget(), y = 0, k = 1, effort = 0;
  let lastY = window.scrollY, last = performance.now();
  let written = '';
  const frame = (now: number) => {
    requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    const dt = Math.min(64, now - last);
    last = now;

    const sy = window.scrollY;
    const speed = Math.abs(sy - lastY) / Math.max(1, dt); // px per ms
    lastY = sy;

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    presence = approach(presence, presenceTarget(), dt, 700);
    y = approach(y, -(sy / max) * window.innerHeight * 0.06, dt, 900);
    effort = approach(effort, Math.min(1, speed / 3), dt, speed / 3 > effort ? 350 : 1400);
    k = 1 + 0.018 * breathAt(now) + 0.02 * effort;

    const next = `${presence.toFixed(3)}|${y.toFixed(1)}|${k.toFixed(4)}`;
    if (next !== written) {
      written = next;
      root.style.setProperty('--presence', presence.toFixed(3));
      root.style.setProperty('--y', `${y.toFixed(1)}px`);
      root.style.setProperty('--k', k.toFixed(4));
    }
  };
  requestAnimationFrame(frame);
}
