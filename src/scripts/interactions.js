// Site-wide interactions. Loaded once by BaseLayout.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* ---------- Scroll reveal ---------- */
const revealables = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
  );
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add('is-in'));
}

/* ---------- Custom cursor blob ---------- */
const cursor = document.getElementById('cursor');
if (cursor && finePointer && !reduceMotion) {
  const label = cursor.querySelector('span');
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  window.addEventListener('pointermove', (e) => {
    x = e.clientX;
    y = e.clientY;
    cursor.classList.add('is-active');
  }, { passive: true });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));

  const tick = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(tick);
  };
  tick();

  document.addEventListener('pointerover', (e) => {
    const target = e.target.closest('a, button, [data-cursor]');
    if (!target) return;
    const text = target.getAttribute('data-cursor');
    cursor.classList.add(text ? 'is-label' : 'is-hover');
    if (text && label) label.textContent = text;
  });
  document.addEventListener('pointerout', (e) => {
    const target = e.target.closest('a, button, [data-cursor]');
    if (!target || target.contains(e.relatedTarget)) return;
    cursor.classList.remove('is-hover', 'is-label');
  });
}

/* ---------- Magnetic elements ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const strength = Number(el.getAttribute('data-magnetic')) || 0.35;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${dx * strength}px ${dy * strength}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}

/* ---------- Theme shuffle ---------- */
const THEMES = 4;
document.querySelectorAll('[data-shuffle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const current = Number(document.documentElement.dataset.theme || 0);
    const next = (current + 1) % THEMES;
    document.documentElement.dataset.theme = String(next);
    try { localStorage.setItem('theme', String(next)); } catch {}
    btn.animate(
      [{ rotate: '0deg' }, { rotate: '360deg' }],
      { duration: reduceMotion ? 1 : 600, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
    );
  });
});
