// Site-wide behaviour, loaded once by BaseLayout. Small and dependency-free.
import { track, type AnalyticsEvent } from '../lib/analytics';

(window as Window & { __pwReady?: boolean }).__pwReady = true;

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(pointer: fine)').matches;

/* Reveal on scroll (§10.3) ------------------------------------------------ */
const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window && !reduce) {
  // A clip-path of inset(0 0 100% 0) leaves no visible area to intersect, so clip reveals
  // are observed through their parent box instead.
  const targets = new Map<Element, HTMLElement[]>();
  revealables.forEach((el) => {
    const key = el.dataset.reveal === 'clip' && el.parentElement ? el.parentElement : el;
    targets.set(key, [...(targets.get(key) ?? []), el]);
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          targets.get(e.target)?.forEach((el) => el.classList.add('is-in'));
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0, rootMargin: '0px 0px -8% 0px' },
  );
  targets.forEach((_, key) => io.observe(key));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

/* Header: compact state on scroll (§6.1 block 2) ------------------------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => {
  if (!document.body.classList.contains('is-locked')) header?.classList.toggle('is-scrolled', window.scrollY > 24);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Coordinates readout ----------------------------------------------------- */
const coordX = document.querySelectorAll<HTMLElement>('[data-coord="x"]');
const coordY = document.querySelectorAll<HTMLElement>('[data-coord="y"]');
const pad = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, '0');
const setCoords = (x: number, y: number) => {
  coordX.forEach((el) => (el.textContent = pad(x)));
  coordY.forEach((el) => (el.textContent = pad(y)));
};
if (coordX.length) {
  if (fine) {
    window.addEventListener('pointermove', (e) => setCoords(e.clientX, e.clientY), { passive: true });
  } else {
    const onTouchScroll = () => setCoords(window.innerWidth / 2, window.scrollY);
    onTouchScroll();
    window.addEventListener('scroll', onTouchScroll, { passive: true });
  }
}

/* Custom cursor (§10.5) ---------------------------------------------------- */
const cursor = document.querySelector<HTMLElement>('[data-cursor-root]');
if (cursor && fine && !reduce) {
  const dot = cursor.querySelector<HTMLElement>('.cursor__dot')!;
  const ring = cursor.querySelector<HTMLElement>('.cursor__ring')!;
  let x = -100, y = -100, rx = x, ry = y;
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    cursor.classList.add('is-active');
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
  const loop = () => {
    rx += (x - rx) * 0.16;
    ry += (y - ry) * 0.16;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  };
  loop();
  document.addEventListener('pointerover', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, summary, [data-cursor]');
    cursor.classList.toggle('is-hover', !!t);
    cursor.classList.toggle('is-view', t?.dataset.cursor === 'view');
  });
}

/* Analytics delegation (§21): elements carry data-track="event_name" ---------- */
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
  const name = el?.dataset.track as AnalyticsEvent | undefined;
  if (name) track(name);
});

/* Page transitions -------------------------------------------------------- */
// Internal links: fade the page out, then navigate explicitly. Navigation itself never
// depends on the animation (it happens on a timer), so a tap always leads somewhere.
const isInternal = (a: HTMLAnchorElement) =>
  a.origin === location.origin && !a.hasAttribute('download') && (!a.target || a.target === '_self') &&
  !(a.pathname === location.pathname && a.hash);
document.addEventListener('click', (e) => {
  if (reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
  if (!a || !isInternal(a)) return;
  e.preventDefault();
  const href = a.href;
  document.body.classList.add('is-leaving');
  window.setTimeout(() => location.assign(href), 320);
});
// Coming back through the history cache: show the page again.
window.addEventListener('pageshow', () => document.body.classList.remove('is-leaving'));
