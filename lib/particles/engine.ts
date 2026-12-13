/**
 * Section particle scene.
 *
 * Each `<ParticleSlot>` gets its own small canvas that sits inside its section
 * and scrolls with it. The dots form the slot's shape, morph between its shapes
 * on a timer (or when told to, for `sync` slots), and are pushed away by the
 * pointer. Nothing travels between sections, and a scene only animates while it
 * is on screen.
 */
import type { ShapeSource } from "./shapes";

export type SlotConfig = {
  /** Shapes this slot cycles through. */
  sources: ShapeSource[];
  /** Milliseconds between shape changes while the slot is visible. */
  interval?: number;
  /** If true, the shape index is driven from outside (see `getIndex`). */
  sync?: boolean;
};

export type SlotSceneOptions = {
  canvas: HTMLCanvasElement;
  /** The slot element; the shape fills its box. */
  host: HTMLElement;
  config: SlotConfig;
  /** Current index for `sync` slots. */
  getIndex: () => number;
  /** Called when an interval slot changes shape. */
  onMorph?: (index: number) => void;
};

type Point = [number, number];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tone: number;
  al: number;
  seed: number;
  gx: number;
  gy: number;
};

/** [main, sea, gold] for light backgrounds, then for dark backgrounds. */
const PALETTE: [number, number, number][][] = [
  [
    [11, 70, 80],
    [28, 140, 140],
    [224, 160, 20],
  ],
  [
    [143, 211, 208],
    [247, 244, 236],
    [255, 194, 61],
  ],
];
/**
 * Dots are drawn in two layers: a crisp front layer and a smaller, fainter
 * back layer, which gives shapes texture and depth without looking heavy.
 */
const DOT_SIZE = [2, 1.4];
const ALPHA = [1, 0.7];
/**
 * Extra room around the slot so dots can scatter past its edges while morphing.
 * The canvas is offset by the same amount in ParticleSlot (-left-12 / -top-12).
 */
const BLEED = 48;
const MIN_PARTICLES = 1200;
const MAX_PARTICLES = 6000;
const POINTER_RADIUS = 80;
const MORPH_MS = 1100;

const gauss = () => {
  let u = 0;
  let v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

const shuffle = <T,>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Rasterises a shape and returns up to `max` points inside it. */
function samplePoints(src: ShapeSource, w: number, h: number, max: number): Point[] {
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const g = off.getContext("2d");
  if (!g) return [[w / 2, h / 2]];
  g.fillStyle = "#000";
  src(g, w, h);
  const data = g.getImageData(0, 0, w, h).data;
  const step = Math.max(2, Math.round(Math.sqrt(w * h) / 220));
  const pts: Point[] = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      if (data[(y * w + x) * 4 + 3] > 128) {
        pts.push([x + (Math.random() - 0.5) * step, y + (Math.random() - 0.5) * step]);
      }
    }
  }
  shuffle(pts);
  if (pts.length > max) pts.length = max;
  return pts.length ? pts : [[w / 2, h / 2]];
}

/** Starts a slot's scene and returns a cleanup function. */
export function createSlotScene({ canvas, host, config, getIndex, onMorph }: SlotSceneOptions): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const dark = host.closest("[data-particle-dark]") ? 1 : 0;

  let w = 0;
  let h = 0;
  let shapes: Point[][] = [];
  const parts: Particle[] = [];
  const buckets: number[][] = Array.from({ length: 6 }, () => []);
  const mouse = { x: -9999, y: -9999 };

  let index = 0;
  let lastIndex = -1;
  let lastSwitch = 0;
  let morphAt = -1e9;
  let raf = 0;
  let visible = false;
  let disposed = false;
  let ready = false;

  const prep = () => {
    const nw = Math.round(host.clientWidth);
    const nh = Math.round(host.clientHeight);
    if (!nw || !nh) return;
    const first = !ready;
    const resized = nw !== w || nh !== h;
    w = nw;
    h = nh;

    const cw = w + BLEED * 2;
    const ch = h + BLEED * 2;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.round(Math.min(MAX_PARTICLES, Math.max(MIN_PARTICLES, (w * h) / 40)));
    if (resized || first) shapes = config.sources.map((s) => samplePoints(s, w, h, count));

    while (parts.length < count) {
      const r = Math.random();
      parts.push({
        // Start as loose dust across the area, then gather into the shape.
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: 0,
        vy: 0,
        // Mostly the main colour, a little sea teal, and a few gold accents.
        tone: r < 0.8 ? 0 : r < 0.93 ? 1 : 2,
        al: Math.random() < 0.65 ? 0 : 1,
        seed: Math.random() * 6.283,
        gx: gauss(),
        gy: gauss(),
      });
    }
    parts.length = count;
    ready = true;
  };

  /** Noise grows with the slot, so small shapes don't explode while morphing. */
  const noiseScale = () => Math.min(1, Math.max(0.3, Math.min(w, h) / 320));

  const frame = (time: number) => {
    raf = 0;
    if (!visible || disposed) return;
    raf = requestAnimationFrame(frame);
    if (!ready) return;

    // Pick the shape to show.
    if (config.sync) {
      index = getIndex() % config.sources.length;
    } else if (!reduce && config.sources.length > 1 && time - lastSwitch > (config.interval ?? 3600)) {
      if (lastIndex !== -1) {
        index = (index + 1) % config.sources.length;
        onMorph?.(index);
      }
      lastSwitch = time;
    }
    if (index !== lastIndex) {
      if (lastIndex !== -1) morphAt = time;
      lastIndex = index;
    }

    const pts = shapes[index];
    const len = pts.length;
    const m = Math.min(1, Math.max(0, (time - morphAt) / MORPH_MS));
    const amp = reduce ? 0 : (m < 1 ? Math.sin(Math.PI * m) : 0) * 0.3 * noiseScale();

    // Pointer position relative to this canvas.
    const rect = canvas.getBoundingClientRect();
    const mx = mouse.x - rect.left;
    const my = mouse.y - rect.top;
    const R2 = POINTER_RADIUS * POINTER_RADIUS;
    for (const bk of buckets) bk.length = 0;

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const t = pts[i % len];
      let tx = t[0] + BLEED;
      let ty = t[1] + BLEED;
      if (amp > 0.002) {
        tx += (Math.sin(ty * 0.006 + time * 0.0009 + p.seed) * 170 + p.gx * 70) * amp;
        ty += (Math.cos(tx * 0.005 + time * 0.0007 + p.seed) * 120 + p.gy * 60) * amp;
      }
      if (reduce) {
        p.x = tx;
        p.y = ty;
      } else {
        p.vx += (tx - p.x) * 0.07;
        p.vy += (ty - p.y) * 0.07;
        const dx = p.x - mx;
        const dy = p.y - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          const dd = Math.sqrt(d2);
          const force = (1 - dd / POINTER_RADIUS) * 6;
          p.vx += (dx / dd) * force;
          p.vy += (dy / dd) * force;
        }
        p.vx *= 0.76;
        p.vy *= 0.76;
        p.x += p.vx + Math.sin(time * 0.0021 + p.seed) * 0.15;
        p.y += p.vy + Math.cos(time * 0.0017 + p.seed) * 0.15;
      }
      buckets[p.tone * 2 + p.al].push(p.x, p.y);
    }

    // Draw each colour bucket as one path of dots, far cheaper than one fill per dot.
    ctx.clearRect(0, 0, w + BLEED * 2, h + BLEED * 2);
    for (let b = 0; b < 6; b++) {
      const list = buckets[b];
      if (!list.length) continue;
      const tone = (b / 2) | 0;
      const al = b % 2;
      const [r, g, bl] = PALETTE[dark][tone];
      const size = DOT_SIZE[al];
      const half = size / 2;
      ctx.fillStyle = `rgba(${r},${g},${bl},${ALPHA[al]})`;
      ctx.beginPath();
      for (let j = 0; j < list.length; j += 2) ctx.rect(list[j] - half, list[j + 1] - half, size, size);
      ctx.fill();
    }
  };

  const start = () => {
    if (!raf && visible && !disposed) raf = requestAnimationFrame(frame);
  };

  const onMove = (e: PointerEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  const onLeave = () => {
    mouse.x = -9999;
    mouse.y = -9999;
  };

  // Only animate while the slot is on screen.
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) start();
    },
    { rootMargin: "100px 0px" },
  );
  let resizeTimer: ReturnType<typeof setTimeout> | undefined;
  const ro = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(prep, 120);
  });

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  const boot = () => {
    if (disposed) return;
    prep();
    io.observe(host);
    ro.observe(host);
  };
  // Text shapes need the web font, so wait for fonts before sampling them.
  if (document.fonts?.ready) document.fonts.ready.then(boot);
  else boot();

  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
  };
}
