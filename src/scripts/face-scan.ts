/**
 * FaceScan — original procedural "3D face scan" renderer (PROJECT.md §4.1, §11.2).
 *
 * An abstract head is defined as a height field, sampled once, then rotated, lit and
 * z-buffered into a low-res offscreen buffer every frame. Tracking boxes and coordinates
 * are drawn crisp on top. No images, no libraries; pauses when off-screen.
 */

type Style = 'solid' | 'scan';
type Framing = 'portrait' | 'eye' | 'profile';

interface Options {
  style: Style;
  framing: Framing;
  tracking: boolean;
  interactive: boolean;
}

interface Sample {
  x: number; y: number; z: number;
  nx: number; ny: number; nz: number;
  row: number;
  /** 0 = open surface, 1 = deep hollow */
  cavity: number;
  /** surface tone: brows, irises, lips */
  albedo: number;
  head: boolean;
}

const g = (dx: number, dy: number, sx: number, sy: number) =>
  Math.exp(-((dx * dx) / (2 * sx * sx) + (dy * dy) / (2 * sy * sy)));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Height of the abstract face at (u, v); null outside the silhouette. v is up. */
function height(u: number, v: number): number | null {
  return heightAndBase(u, v)?.[0] ?? null;
}

/** [height, base dome] — the difference drives cavity (ambient occlusion) shading. */
function heightAndBase(u: number, v: number): [number, number] | null {
  // Smooth |u|: mirrored features without a crease along the centre line.
  const au = Math.sqrt(u * u + 0.0016);
  const jaw = clamp((-0.2 - v) / 0.75, 0, 1);
  const halfW = 0.74 - 0.2 * jaw * jaw;
  const r2 = (u / halfW) ** 2 + ((v - 0.06) / 1.02) ** 2;

  let head: number | null = null;
  let base = 0;
  if (r2 < 1) {
    base = 0.62 * Math.sqrt(1 - r2);
    let z = base;
    z += 0.12 * g(au - 0.27, v - 0.31, 0.2, 0.05);   // brow ridge
    z += 0.05 * g(u, v - 0.3, 0.09, 0.07);           // glabella
    z -= 0.26 * g(au - 0.29, v - 0.14, 0.12, 0.08);  // eye sockets
    z += 0.13 * g(au - 0.29, v - 0.125, 0.062, 0.04); // eyeballs
    z += 0.04 * g(au - 0.29, v - 0.16, 0.075, 0.012); // upper lids
    z += 0.03 * g(au - 0.29, v - 0.075, 0.08, 0.012); // lower lids
    z += 0.26 * g(u, v + 0.06, 0.068, 0.17) * clamp((0.27 - v) / 0.12, 0, 1); // nose bridge
    z += 0.17 * g(u, v + 0.24, 0.08, 0.065);         // nose tip
    z += 0.07 * g(au - 0.1, v + 0.28, 0.05, 0.045);  // nostril wings
    z -= 0.06 * g(au - 0.055, v + 0.33, 0.03, 0.018); // nostrils
    z -= 0.05 * g(au - 0.19, v + 0.4, 0.035, 0.13);  // nasolabial folds
    z += 0.025 * g(u, v + 0.42, 0.03, 0.05);         // philtrum
    z += 0.1 * g(u, v + 0.49, 0.17, 0.036);          // upper lip
    z -= 0.09 * g(u, v + 0.548, 0.19, 0.012);        // mouth line
    z += 0.09 * g(u, v + 0.6, 0.14, 0.036);          // lower lip
    z -= 0.04 * g(u, v + 0.69, 0.12, 0.03);          // under-lip groove
    z += 0.1 * g(u, v + 0.84, 0.14, 0.085);          // chin
    z += 0.08 * g(au - 0.42, v + 0.04, 0.12, 0.1);   // cheekbones
    z -= 0.05 * g(au - 0.33, v + 0.3, 0.1, 0.12);    // cheek hollows
    z -= 0.06 * g(au - 0.6, v - 0.2, 0.08, 0.2);     // temples
    head = z;
  }

  // Neck, set back behind the jaw
  let neck: number | null = null;
  const neckW = 0.27 + 0.06 * clamp((-1.15 - v) / 0.4, 0, 1);
  if (v < -0.55 && v > -1.55 && au < neckW) {
    neck = 0.34 * Math.sqrt(1 - (u / neckW) ** 2) - 0.08;
  }

  if (head === null) return neck === null ? null : [neck, neck];
  if (neck === null) return [head, base];
  return head >= neck ? [head, base] : [neck, neck];
}

function sampleFace(step: number): Sample[] {
  const out: Sample[] = [];
  const e = step * 0.6;
  let row = 0;
  for (let v = 1.12; v > -1.55; v -= step, row++) {
    for (let u = -0.8; u <= 0.8; u += step) {
      const hb = heightAndBase(u, v);
      if (hb === null) continue;
      const [z, base] = hb;
      const zx = (height(u + e, v) ?? z) - (height(u - e, v) ?? z);
      const zy = (height(u, v + e) ?? z) - (height(u, v - e) ?? z);
      let nx = -zx / (2 * e), ny = -zy / (2 * e), nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const cavity = clamp((base - z) * 4.2, 0, 1);
      const au = Math.sqrt(u * u + 0.0016);
      const albedo =
        1 -
        0.62 * g(au - 0.29, v - 0.122, 0.026, 0.026) -          // irises
        0.5 * g(au - 0.29 + (au - 0.29) * 0.4, v - 0.3 + (au - 0.22) * 0.12, 0.11, 0.018) - // brows
        0.18 * g(u, v + 0.55, 0.15, 0.05);                       // lips
      out.push({ x: u, y: v, z, nx, ny, nz, row, cavity, albedo: clamp(albedo, 0.15, 1), head: v > -0.98 });
    }
  }
  return out;
}

// Light from upper left-front, fixed in view space: shadows move as the head turns.
const L = (() => { const l = [-0.5, 0.38, 0.78]; const n = Math.hypot(...l); return l.map((c) => c / n); })();

const FEATURES = [
  { id: 'eye_l', u: -0.29, v: 0.12 },
  { id: 'eye_r', u: 0.29, v: 0.12 },
  { id: 'nose', u: 0, v: -0.24 },
  { id: 'mouth', u: 0, v: -0.555 },
];

const FRAMING: Record<Framing, { cx: number; cy: number; zoom: number; yaw: number; pitch: number }> = {
  portrait: { cx: 0.02, cy: -0.4, zoom: 1.45, yaw: -0.24, pitch: 0.05 },
  eye: { cx: -0.27, cy: 0.06, zoom: 3.1, yaw: -0.18, pitch: 0.02 },
  profile: { cx: 0.08, cy: -0.1, zoom: 1.05, yaw: -0.72, pitch: 0.06 },
};

export function mountFaceScan(canvas: HTMLCanvasElement, opts: Options) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const small = window.matchMedia('(max-width: 767px)').matches;

  const frame = FRAMING[opts.framing];
  let samples: Sample[] = [];
  let sampledFor = 0;

  const buf = document.createElement('canvas');
  const bctx = buf.getContext('2d', { willReadFrequently: true })!;
  let W = 0, H = 0, BW = 0, BH = 0, dpr = 1;
  // Narrow screens: pull the camera back so the whole head fits the column.
  let zoom = frame.zoom, cyOff = frame.cy;
  let img: ImageData, depth: Float32Array;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    // Low-res buffer: soft, filmic, and cheap.
    const k = opts.framing === 'eye' ? 2 : 2.2;
    BW = Math.max(1, Math.round(W / k));
    BH = Math.max(1, Math.round(H / k));
    buf.width = BW; buf.height = BH;
    img = bctx.createImageData(BW, BH);
    depth = new Float32Array(BW * BH);
    const narrow = opts.framing === 'portrait' && (W < 640 || W / H < 0.9);
    zoom = narrow ? frame.zoom * 0.72 : frame.zoom;
    cyOff = narrow ? frame.cy * 0.3 : frame.cy;
    // Sample density follows the rendered scale so the splats never leave holes.
    const scale = Math.min(BW / 1.9, BH / 3.05) * zoom;
    const step = clamp(0.8 / scale, 0.0035, 0.02);
    if (Math.abs(step - sampledFor) / step > 0.15) {
      samples = sampleFace(step);
      sampledFor = step;
    }
  };
  resize();

  let yaw = frame.yaw, pitch = frame.pitch, tYaw = yaw, tPitch = pitch;
  let pointerX = 0.5, pointerY = 0.5, hasPointer = false;

  if (opts.interactive && fine && !reduce) {
    window.addEventListener('pointermove', (e) => {
      pointerX = e.clientX / window.innerWidth;
      pointerY = e.clientY / window.innerHeight;
      hasPointer = true;
    }, { passive: true });
  }

  const project = (x: number, y: number, z: number, cy: number, sy: number, cp: number, sp: number) => {
    // yaw around Y, then pitch around X
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    const y1 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    return [x1, y1, z2] as const;
  };

  const draw = (time: number) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const scale = Math.min(BW / 1.9, BH / 3.05) * zoom;
    const ox = BW / 2 - frame.cx * scale;
    const oy = BH / 2 + cyOff * scale;
    const persp = 4.2;

    const data = img.data;
    data.fill(0);
    depth.fill(-1e9);
    const scanMod = opts.style === 'scan' ? 5 : 0;
    let minX = BW, maxX = 0, minY = BH, maxY = 0;

    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (scanMod && s.row % scanMod !== 0) continue;
      const [x1, y1, z1] = project(s.x, s.y, s.z, cy, sy, cp, sp);
      const f = persp / (persp - z1);
      const px = (ox + x1 * scale * f) | 0;
      const py = (oy - y1 * scale * f) | 0;
      if (px < 0 || py < 0 || px >= BW - 1 || py >= BH - 1) continue;
      if (s.head) {
        if (px < minX) minX = px; if (px > maxX) maxX = px;
        if (py < minY) minY = py; if (py > maxY) maxY = py;
      }

      const [nx, ny, nz] = project(s.nx, s.ny, s.nz, cy, sy, cp, sp);
      const ndl = nx * L[0] + ny * L[1] + nz * L[2];
      const diff = Math.max(0, (ndl + 0.3) / 1.3); // wrapped light: soft terminator
      const rim = Math.pow(1 - Math.max(0, nz), 4) * 0.45;
      const ao = 1 - s.cavity * 0.75;
      let b = (0.02 + Math.pow(diff, 1.6) * 0.98) * ao * s.albedo + rim;
      if (opts.style === 'scan') b = (0.22 + diff * 0.85) * (1 - s.cavity * 0.5) * s.albedo + rim * 0.5;
      // film curve
      b = Math.min(1, b);
      b = b * b * (3 - 2 * b);
      const val = Math.round(b * 236);

      // 2x2 splat with depth test
      for (let dy = 0; dy < 2; dy++) {
        for (let dx = 0; dx < (scanMod ? 1 : 2); dx++) {
          const idx = (py + dy) * BW + (px + dx);
          if (z1 > depth[idx]) {
            depth[idx] = z1;
            const o = idx * 4;
            data[o] = data[o + 1] = data[o + 2] = val;
            data[o + 3] = 255;
          }
        }
      }
    }

    // Animated grain + horizontal scan banding inside the buffer
    const band = (time * 0.04) % BH;
    for (let p = 0, n = BW * BH; p < n; p++) {
      const o = p * 4;
      if (data[o + 3] === 0) continue;
      const row = (p / BW) | 0;
      const near = Math.abs(row - band);
      const lift = near < 1 ? 12 : 0;
      const noise = (Math.random() - 0.5) * 22;
      const v = Math.max(0, Math.min(255, data[o] + noise + lift));
      data[o] = data[o + 1] = data[o + 2] = v;
    }
    bctx.putImageData(img, 0, 0);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = 'blur(0.7px)';
    ctx.drawImage(buf, 0, 0, W, H);
    ctx.filter = 'none';

    if (opts.tracking) drawTracking(cy, sy, cp, sp, scale, ox, oy, persp, time, [minX, minY, maxX, maxY]);
  };

  const drawTracking = (
    cy: number, sy: number, cp: number, sp: number,
    scale: number, ox: number, oy: number, persp: number, time: number,
    bbox: [number, number, number, number],
  ) => {
    const k = W / BW;
    const pts = FEATURES.map((ft) => {
      const z = height(ft.u, ft.v) ?? 0;
      const [x1, y1, z1] = project(ft.u, ft.v, z, cy, sy, cp, sp);
      const f = persp / (persp - z1);
      return { id: ft.id, x: (ox + x1 * scale * f) * k, y: (oy - y1 * scale * f) * k };
    });
    const sx = (x: number) => Math.round((x / W) * 1920);
    const syc = (y: number) => Math.round((y / H) * 1080);

    ctx.save();
    ctx.lineWidth = 1;
    ctx.font = `${W < 520 ? 9 : 11}px "IBM Plex Mono", ui-monospace, monospace`;
    ctx.textBaseline = 'bottom';
    const ink = 'rgba(240,240,238,0.72)';
    const faint = 'rgba(240,240,238,0.32)';

    const box = (x: number, y: number, w: number, h: number, label?: string, dot = true) => {
      ctx.strokeStyle = ink;
      ctx.strokeRect(Math.round(x - w / 2) + 0.5, Math.round(y - h / 2) + 0.5, w, h);
      if (dot) { ctx.fillStyle = ink; ctx.fillRect(Math.round(x) - 1.5, Math.round(y) - 1.5, 3, 3); }
      if (label) { ctx.fillStyle = ink; ctx.fillText(label, Math.round(x - w / 2), Math.round(y - h / 2) - 4); }
    };

    const s = W < 520 ? 0.75 : 1;
    const [el, er, nose, mouth] = pts;
    box(el.x, el.y, 30 * s, 20 * s, `x: ${sx(el.x)}  y: ${syc(el.y)}`);
    box(er.x, er.y, 30 * s, 20 * s, `x: ${sx(er.x)}  y: ${syc(er.y)}`);
    box(nose.x, nose.y, 22 * s, 22 * s);
    box(mouth.x, mouth.y, 64 * s, 18 * s, undefined, false);

    // Face bounding box (from the drawn silhouette) with crop corners
    const padB = 8 * s;
    const x0 = bbox[0] * k - padB, y0 = bbox[1] * k - padB;
    const fw = (bbox[2] - bbox[0]) * k + padB * 2, fh = (bbox[3] - bbox[1]) * k + padB * 2;
    ctx.strokeStyle = faint;
    ctx.strokeRect(Math.round(x0) + 0.5, Math.round(y0) + 0.5, Math.round(fw), Math.round(fh));
    ctx.strokeStyle = ink;
    const c = 12 * s;
    ctx.beginPath();
    for (const [cx0, cy0, dx, dy] of [[x0, y0, 1, 1], [x0 + fw, y0, -1, 1], [x0, y0 + fh, 1, -1], [x0 + fw, y0 + fh, -1, -1]]) {
      ctx.moveTo(cx0 + dx * c, cy0); ctx.lineTo(cx0, cy0); ctx.lineTo(cx0, cy0 + dy * c);
    }
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.fillText(`subject_01 · conf ${(0.97 + 0.02 * Math.sin(time / 900)).toFixed(2)}`, Math.round(x0), Math.round(y0) - 4);

    // Dashed tracking lines to a drifting anchor
    const ax = W * (W < 520 ? 0.8 : 0.86) + Math.sin(time / 2400) * W * 0.03;
    const ay = H * 0.16 + Math.cos(time / 3100) * H * 0.03;
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = faint;
    ctx.beginPath();
    ctx.moveTo(er.x, er.y); ctx.lineTo(ax, ay);
    ctx.moveTo(el.x, el.y); ctx.lineTo(er.x, er.y);
    ctx.moveTo(nose.x, nose.y); ctx.lineTo(W * 0.04, H * 0.92);
    ctx.stroke();
    ctx.setLineDash([]);
    box(ax, ay, 46 * s, 34 * s, `x: ${sx(ax)}  y: ${syc(ay)}`);
    ctx.restore();
  };

  // Loop -------------------------------------------------------------------
  let visible = true;
  let raf = 0;
  let last = 0;
  const minFrame = small ? 1000 / 30 : 1000 / 50;

  const tick = (t: number) => {
    raf = requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    if (t - last < minFrame) return;
    last = t;
    if (hasPointer) {
      tYaw = frame.yaw + (pointerX - 0.5) * 0.7;
      tPitch = frame.pitch + (pointerY - 0.5) * 0.3;
    } else {
      tYaw = frame.yaw + Math.sin(t / 4200) * 0.16;
      tPitch = frame.pitch + Math.sin(t / 5300) * 0.05;
    }
    yaw += (tYaw - yaw) * 0.06;
    pitch += (tPitch - pitch) * 0.06;
    draw(t);
  };

  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { rootMargin: '100px' });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { resize(); if (reduce) draw(0); });
  ro.observe(canvas);

  canvas.dataset.ready = 'true';
  if (reduce) draw(0);
  else raf = requestAnimationFrame(tick);

  return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
}
