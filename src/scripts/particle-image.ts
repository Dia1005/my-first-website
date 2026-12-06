/**
 * Particle image: an image that dissolves into particles along a soft wave and reassembles.
 *
 * The picture itself stays crisp at rest. A wave front sweeps across it: behind the front the
 * picture is erased and its pixels continue as particles that drift away, then fly back.
 * Extra effects: assembly on first view, a pointer/touch "brush" that blows particles aside,
 * scatter on scroll-out and floating dust.
 *
 * With a <video> inside, its frames are drawn instead of the still, so the figure itself moves.
 *
 * Decorative only. Without JS or with prefers-reduced-motion the plain <img> is shown.
 */

type Dir = 'left' | 'right' | 'up' | 'down';

const EDGE = 0.3; // softness of the wave front, in fractions of the image (wide = no visible edge)
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function mountParticleImage(root: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const img = root.querySelector('img');
  const canvas = root.querySelector('canvas');
  const video = root.querySelector('video');
  const ctx = canvas?.getContext('2d');
  if (!img || !canvas || !ctx) return;

  const dir = (root.dataset.dir as Dir) || 'left';
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--c-black').trim() || '#080808';
  const amount = Number(root.dataset.amount ?? 0.55);
  const fx = Number(root.dataset.fx ?? 0.5);
  const fy = Number(root.dataset.fy ?? 0.5);
  const small = window.matchMedia('(max-width: 767px)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const [vx, vy] = dir === 'left' ? [-1, 0] : dir === 'right' ? [1, 0] : dir === 'up' ? [0, -1] : [0, 1];

  // Particle buffer, drawn at CSS-pixel resolution and scaled up softly.
  const pcanvas = document.createElement('canvas');
  const pctx = pcanvas.getContext('2d')!;
  let pdata: ImageData;

  let W = 0, H = 0, dpr = 1;
  let rect = { x: 0, y: 0, w: 0, h: 0 }; // where the image is drawn (object-fit: cover)
  let n = 0;
  let box = { x0: 0, y0: 0, x1: 1, y1: 1 }; // bounds of the subject (bright pixels)
  let hx = new Float32Array(0), hy = hx, br = hx, uu = hx, dist = hx, seed = hx;

  // Floating dust
  const DUST = small ? 50 : 110;
  const dust = Array.from({ length: DUST }, () => ({ x: Math.random(), y: Math.random(), s: 0.2 + Math.random() * 0.8 }));

  /** u: position of a point along the wave axis (0 = where dissolving starts). */
  // The wave runs across the subject itself, not the whole frame.
  const axisU = (x: number, y: number) => {
    const bw = box.x1 - box.x0 || 1, bh = box.y1 - box.y0 || 1;
    return dir === 'left' ? (x - box.x0) / bw : dir === 'right' ? (box.x1 - x) / bw : dir === 'up' ? (y - box.y0) / bh : (box.y1 - y) / bh;
  };
  const axisPoint = (u: number): [number, number] => {
    const bw = box.x1 - box.x0, bh = box.y1 - box.y0;
    return dir === 'left' ? [box.x0 + u * bw, 0] : dir === 'right' ? [box.x1 - u * bw, 0] : dir === 'up' ? [0, box.y0 + u * bh] : [0, box.y1 - u * bh];
  };

  const layout = () => {
    const r = root.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    pcanvas.width = W;
    pcanvas.height = H;
    pdata = pctx.createImageData(W, H);

    const iw = img.naturalWidth, ih = img.naturalHeight;
    const s = Math.max(W / iw, H / ih);
    rect = { w: iw * s, h: ih * s, x: (W - iw * s) * fx, y: (H - ih * s) * fy };

    sample(playing() ? video! : img);
  };

  // Sample the picture (or the current video frame) into particles; brighter pixels are kept more often.
  const off = document.createElement('canvas');
  const octx = off.getContext('2d', { willReadFrequently: true })!;
  let sampledAt = 0;
  const sample = (source: CanvasImageSource) => {
    sampledAt = performance.now();
    off.width = W; off.height = H;
    octx.drawImage(source, rect.x, rect.y, rect.w, rect.h);
    const src = octx.getImageData(0, 0, W, H).data;
    const target = small ? 16000 : 42000;
    const step = Math.max(1, Math.ceil(Math.sqrt((W * H * 0.3) / target)));
    const ax: number[] = [], ay: number[] = [], ab: number[] = [];
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        const px = Math.min(W - 1, x + ((Math.random() * step) | 0));
        const py = Math.min(H - 1, y + ((Math.random() * step) | 0));
        const b = src[(py * W + px) * 4] / 255;
        if (b < 0.07 || Math.random() > b * 2.2) continue;
        ax.push(px); ay.push(py); ab.push(b);
      }
    }
    n = ax.length;
    if (n) {
      const q = (arr: number[], f: number) => { const v = [...arr].sort((a, b) => a - b); return v[Math.floor((v.length - 1) * f)]; };
      box = { x0: q(ax, 0.02), x1: q(ax, 0.98), y0: q(ay, 0.02), y1: q(ay, 0.98) };
    }
    hx = Float32Array.from(ax); hy = Float32Array.from(ay); br = Float32Array.from(ab);
    uu = new Float32Array(n); dist = new Float32Array(n); seed = new Float32Array(n);
    const reach = Math.max(W, H);
    for (let i = 0; i < n; i++) {
      uu[i] = axisU(hx[i], hy[i]) + (Math.random() - 0.5) * 0.12;
      dist[i] = reach * (0.04 + Math.pow(Math.random(), 2) * 0.3);
      seed[i] = Math.random() * Math.PI * 2;
    }
  };

  // ---- Timeline: intro assembly, then a slow loop of dissolve / reassemble ----
  const INTRO = 2600, HOLD = 3800, OUT = 3200, REST = 1400, BACK = 3000;
  const LOOP = HOLD + OUT + REST + BACK;
  let started = -1;
  // The first-visit preloader covers the page for ~1 s: let the assembly start after it.
  const lead = document.documentElement.classList.contains('show-preloader') ? 1100 : 0;
  const frontAt = (t: number) => {
    const full = 1 + EDGE;
    if (t < INTRO) return full * (1 - ease(t / INTRO));
    const k = (t - INTRO) % LOOP;
    if (k < HOLD) return 0;
    if (k < HOLD + OUT) return amount * ease((k - HOLD) / OUT);
    if (k < HOLD + OUT + REST) return amount;
    return amount * (1 - ease((k - HOLD - OUT - REST) / BACK));
  };

  // ---- Optional looping video: the figure itself moves; drawn in place of the still ----
  let videoOk = false;
  let videoSince = 0; // when the video took over: the still dissolves into it, no cut
  let pickVideo = () => {};
  if (video) {
    const mq = window.matchMedia(video.dataset.portrait || '(max-width: 767px)');
    const pick = () => {
      const next = (mq.matches ? video.dataset.srcMobile : video.dataset.src) || '';
      if (!next || video.getAttribute('src') === next) return;
      videoOk = false;
      video.src = next;
      video.load();
      if (visible) video.play().catch(() => {});
    };
    video.addEventListener('playing', () => { if (!videoOk) videoSince = performance.now(); videoOk = true; });
    video.addEventListener('error', () => { videoOk = false; });
    // Loaded only once the block comes into view (see the observer below).
    mq.addEventListener('change', () => { if (video.getAttribute('src')) pick(); });
    pickVideo = pick;
  }
  const playing = () => !!video && videoOk && video.readyState >= 2;

  // ---- Breathing: one rhythm for the whole site (matches --breath in tokens.css) ----
  const BREATH = 6400;
  const breathAt = (now: number) => {
    const ph = (now % BREATH) / BREATH;
    return ph < 0.4 ? ease(ph / 0.4) : 1 - ease((ph - 0.4) / 0.6);
  };

  // ---- Pointer / touch brush ----
  let pxT = -1e4, pyT = -1e4, px = -1e4, py = -1e4, pIn = 0, pInT = 0;
  const onMove = (cx: number, cy: number) => {
    const r = canvas.getBoundingClientRect();
    pxT = cx - r.left; pyT = cy - r.top;
    if (px < -1e3) { px = pxT; py = pyT; }
    pInT = 1;
  };
  root.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
  root.addEventListener('pointerleave', () => { pInT = 0; }, { passive: true });
  root.addEventListener('touchmove', (e) => { const t = e.touches[0]; if (t) onMove(t.clientX, t.clientY); }, { passive: true });
  root.addEventListener('touchend', () => { pInT = 0; }, { passive: true });
  const R = () => Math.max(70, Math.min(W, H) * (fine ? 0.16 : 0.22));

  const draw = (now: number) => {
    if (started < 0) started = now + lead;
    const t = Math.max(0, now - started);

    // Scroll-out scatter: as the block leaves through the top, more of it dissolves.
    const top = root.getBoundingClientRect().top;
    const scroll = clamp01(-top / Math.max(1, H)) * (1 + EDGE);
    const F = Math.max(frontAt(t), scroll);
    // While the picture is whole, re-sample particles from the moving figure now and then,
    // so the next dissolve starts from the pose it is actually in.
    if (F <= 0 && pIn < 0.01 && playing() && now - sampledAt > 1500) sample(video!);

    px += (pxT - px) * 0.12; py += (pyT - py) * 0.12;
    pIn += (pInT - pIn) * 0.06;
    const rad = R();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);
    // Breath: the figure swells a little on the inhale and settles on the longer exhale.
    const k = 1 + 0.022 * breathAt(now);
    const ox = W * 0.6, oy = H * 0.4;
    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox * (1 - k), dpr * oy * (1 - k));

    // 1. The picture, erased behind the wave front and under the brush.
    if (F < 1 + EDGE) {
      const vmix = playing() ? clamp01((now - videoSince) / 1400) : 0;
      if (vmix < 1) ctx.drawImage(img, rect.x, rect.y, rect.w, rect.h);
      if (vmix > 0) {
        ctx.globalAlpha = vmix * vmix * (3 - 2 * vmix);
        ctx.drawImage(video!, rect.x, rect.y, rect.w, rect.h);
        ctx.globalAlpha = 1;
      }
      // Lift the picture's black to the page black, so the dissolved part and the solid part
      // share one background: no box, no edge where the wave passes.
      ctx.globalCompositeOperation = 'lighten';
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'destination-out';
      if (F > 0) {
        const [x0, y0] = axisPoint(F - EDGE);
        const [x1, y1] = axisPoint(F);
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
      if (pIn > 0.01) {
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, `rgba(0,0,0,${0.92 * pIn})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    // 2. Particles for everything that is not "solid".
    const d = pdata.data;
    d.fill(0);
    const time = t * 0.0006;
    const brush = pIn > 0.01;
    for (let i = 0; i < n; i++) {
      let p = (F - uu[i]) / EDGE;
      p = p <= 0 ? 0 : p >= 1 ? 1 : p * p * (3 - 2 * p);
      let q = 0, ox = 0, oy = 0;
      if (brush) {
        const dx = hx[i] - px, dy = hy[i] - py;
        const dd = dx * dx + dy * dy;
        if (dd < rad * rad) {
          const l = Math.sqrt(dd) || 1;
          q = (1 - l / rad) * pIn;
          q *= q * (3 - 2 * q);
          ox = (dx / l) * q * rad * 0.9;
          oy = (dy / l) * q * rad * 0.9;
          if (q > p) p = q * 0.95;
        }
      }
      if (p < 0.004) continue;
      const s = seed[i];
      const m = dist[i] * p;
      const wob = Math.sin(s * 3 + time + hy[i] * 0.012) * m * 0.22;
      const x = hx[i] + vx * m - vy * wob + ox + Math.cos(s + time * 1.7) * p * 3;
      const y = hy[i] + vy * m + vx * wob + oy + Math.sin(s + time * 1.3) * p * 3;
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const a = Math.min(1, br[i] * 1.5) * (p < 0.06 ? p / 0.06 : 1) * (1 - 0.3 * p) * 255;
      const k = (((y | 0) * W + (x | 0)) << 2);
      d[k] = d[k + 1] = d[k + 2] = 255;
      d[k + 3] = Math.min(255, d[k + 3] + a);
      if (br[i] > 0.45 && x < W - 1) { // bright points get a little weight
        d[k + 4] = d[k + 5] = d[k + 6] = 255;
        d[k + 7] = Math.min(255, d[k + 7] + a * 0.7);
      }
    }
    pctx.putImageData(pdata, 0, 0);
    ctx.drawImage(pcanvas, 0, 0, W, H);

    // 3. Floating dust.
    ctx.fillStyle = 'rgba(240,240,238,0.35)';
    for (const p of dust) {
      p.x = (p.x + vx * 0.00012 * p.s + 1) % 1;
      p.y = (p.y + (vy || -0.4) * 0.00012 * p.s + 1) % 1;
      ctx.globalAlpha = 0.25 + 0.5 * p.s * (0.5 + 0.5 * Math.sin(time * 4 + p.s * 20));
      ctx.fillRect(p.x * W, p.y * H, p.s > 0.8 ? 1.5 : 1, p.s > 0.8 ? 1.5 : 1);
    }
    ctx.globalAlpha = 1;
  };

  // ---- Loop control: only while visible ----
  let visible = false, raf = 0, last = 0, ready = false, pausedAt = 0;
  const minFrame = 1000 / 60; // every display frame: a lower cap judders against scrolling
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden || now - last < minFrame - 1) return;
    last = now;
    draw(now);
  };
  const io = new IntersectionObserver(([e]) => {
    const was = visible;
    visible = e.isIntersecting;
    if (video && ready) {
      if (visible) { pickVideo(); video.play().catch(() => {}); } else video.pause();
    }
    // Keep the timeline where it was while off-screen.
    if (!visible && was) pausedAt = performance.now();
    if (visible && !was && pausedAt && started >= 0) started += performance.now() - pausedAt;
  }, { rootMargin: '80px' });

  const start = () => {
    layout();
    if (!n) return;
    if (!ready) {
      ready = true;
      root.classList.add('is-live');
      io.observe(root);
      document.addEventListener('visibilitychange', () => { if (video && !document.hidden && visible) video.play().catch(() => {}); });
      raf = requestAnimationFrame(tick);
    }
  };

  let rt = 0;
  new ResizeObserver(() => {
    if (!ready) return;
    clearTimeout(rt);
    rt = window.setTimeout(layout, 160);
  }).observe(root);
  // A different <source> may load after an orientation change.
  img.addEventListener('load', () => { if (ready) layout(); });

  (img.complete && img.naturalWidth ? Promise.resolve() : img.decode()).then(start).catch(() => {});
  return () => cancelAnimationFrame(raf);
}
