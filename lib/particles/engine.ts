/**
 * Scroll-linked particle field.
 *
 * One fixed full-screen canvas holds ~7,000 particles. The page marks "slots"
 * with `data-particle-slot="<id>"`; the particles form the shape for the slot
 * nearest the middle of the viewport and stream to the next slot as you scroll.
 * Over elements marked `data-particle-dark` the particles switch to a light
 * palette. Pointer movement pushes nearby particles away.
 */
import type { ShapeSource } from "./shapes";

export type SlotConfig = {
  /** Shapes this slot cycles through. */
  sources: ShapeSource[];
  /** Milliseconds between shape changes while the slot is in focus. */
  interval?: number;
  /** If true, the shape index is driven from outside (see `getIndex`). */
  sync?: boolean;
};

export type SceneOptions = {
  canvas: HTMLCanvasElement;
  root: HTMLElement;
  slots: Record<string, SlotConfig>;
  /** Current index for `sync` slots. */
  getIndex: (id: string) => number;
  /** Called when an interval slot changes shape. */
  onMorph?: (id: string, index: number) => void;
};

type Point = [number, number];

type SlotState = SlotConfig & { wi: number; last: number; morph: number; lastSi: number };

type Particle = {
  x: number;
  y: number;
  px: number;
  py: number;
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
    [247, 244, 236],
    [143, 211, 208],
    [255, 194, 61],
  ],
];
const ALPHA = [1, 0.5];
const MAX_PARTICLES = 7000;
const POINTER_RADIUS = 90;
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

/** Rasterises a shape and returns up to MAX_PARTICLES points inside it. */
function samplePoints(src: ShapeSource, w: number, h: number): Point[] {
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
  if (pts.length > MAX_PARTICLES) pts.length = MAX_PARTICLES;
  return pts.length ? pts : [[w / 2, h / 2]];
}

/** Starts the scene and returns a cleanup function. */
export function createParticleScene({ canvas, root, slots: slotConfig, getIndex, onMorph }: SceneOptions): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

  const cfg: Record<string, SlotState> = {};
  for (const [id, c] of Object.entries(slotConfig)) cfg[id] = { ...c, wi: 0, last: 0, morph: -1e9, lastSi: -1 };

  let slots: { id: string; el: Element; k: SlotState }[] = [];
  let darkEls: Element[] = [];
  const cache: Record<string, { w: number; h: number; pts: Point[][] }> = {};
  const parts: Particle[] = [];
  let vw = 0;
  let vh = 0;
  let raf = 0;
  let dominant: number | null = null;
  let disposed = false;
  const mouse = { x: -9999, y: -9999 };
  const buckets: number[][] = Array.from({ length: 12 }, () => []);

  const prep = () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
    const dpr = vh > 1400 ? 1 : Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";

    darkEls = Array.from(root.querySelectorAll("[data-particle-dark]"));
    slots = [];
    root.querySelectorAll<HTMLElement>("[data-particle-slot]").forEach((el) => {
      const id = el.dataset.particleSlot ?? "";
      const k = cfg[id];
      const w = Math.round(el.clientWidth);
      const h = Math.round(el.clientHeight);
      if (!k || !w || !h) return;
      const cur = cache[id];
      if (!cur || cur.w !== w || cur.h !== h) cache[id] = { w, h, pts: k.sources.map((s) => samplePoints(s, w, h)) };
      slots.push({ id, el, k });
    });

    while (parts.length < MAX_PARTICLES) {
      const r = Math.random();
      parts.push({
        x: Math.random() * vw,
        y: Math.random() * vh,
        px: 0,
        py: 0,
        vx: 0,
        vy: 0,
        tone: r < 0.7 ? 0 : r < 0.92 ? 1 : 2,
        al: Math.random() < 0.5 ? 0 : 1,
        seed: Math.random() * 6.283,
        gx: gauss(),
        gy: gauss(),
      });
    }
    parts.forEach((p) => {
      p.px = p.x;
      p.py = p.y;
    });
  };

  const targetsFor = (slot: (typeof slots)[number], r: DOMRect, time: number, isDominant: boolean) => {
    const k = slot.k;
    const cc = cache[slot.id];
    let si: number;
    if (k.sync) {
      si = getIndex(slot.id) % k.sources.length;
    } else {
      if (isDominant && !reduce && time - k.last > (k.interval ?? 3600)) {
        k.wi = (k.wi + 1) % k.sources.length;
        k.last = time;
        onMorph?.(slot.id, k.wi);
      }
      si = k.wi;
    }
    if (si !== k.lastSi) {
      if (k.lastSi !== -1) k.morph = time;
      k.lastSi = si;
    }
    const m = Math.min(1, Math.max(0, (time - k.morph) / MORPH_MS));
    const flow = m < 1 ? Math.sin(Math.PI * m) : 0;
    return { pts: cc.pts[si], ox: r.left, oy: r.top, flow };
  };

  const frame = (time: number) => {
    raf = requestAnimationFrame(frame);
    if (!slots.length) return;

    const rects = slots.map((s) => s.el.getBoundingClientRect());
    const darks: DOMRect[] = [];
    for (const el of darkEls) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) darks.push(r);
    }

    // Find the two slots either side of the viewport centre and blend between them.
    const focus = vh * 0.5;
    const centres = rects.map((r) => (r.top + r.bottom) / 2);
    const last = slots.length - 1;
    let ia = 0;
    let ib = 0;
    let s = 0;
    if (focus >= centres[last]) {
      ia = ib = last;
    } else if (focus > centres[0]) {
      for (let i = 0; i < last; i++) {
        if (centres[i] <= focus && focus <= centres[i + 1]) {
          ia = i;
          ib = i + 1;
          const t = (focus - centres[i]) / Math.max(1, centres[i + 1] - centres[i]);
          const u = Math.min(1, Math.max(0, (t - 0.22) / 0.56));
          s = u * u * (3 - 2 * u);
          break;
        }
      }
    }

    const domIdx = s < 0.5 ? ia : ib;
    if (dominant !== domIdx) {
      slots[domIdx].k.last = time;
      dominant = domIdx;
    }
    const A = targetsFor(slots[ia], rects[ia], time, domIdx === ia);
    const B = ib === ia ? A : targetsFor(slots[ib], rects[ib], time, domIdx === ib);
    const travel = Math.sin(Math.PI * s);
    const morphAmp = (A.flow * (1 - s) + B.flow * s) * 0.45;
    const amp = reduce ? 0 : Math.max(travel, morphAmp);
    const lenA = A.pts.length;
    const lenB = B.pts.length;
    const R2 = POINTER_RADIUS * POINTER_RADIUS;
    for (const bk of buckets) bk.length = 0;

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      const a = A.pts[i % lenA];
      const b = B.pts[i % lenB];
      let tx = (A.ox + a[0]) * (1 - s) + (B.ox + b[0]) * s;
      let ty = (A.oy + a[1]) * (1 - s) + (B.oy + b[1]) * s;
      if (amp > 0.002) {
        tx += (Math.sin(ty * 0.006 + time * 0.0009 + p.seed) * 170 + p.gx * 70) * amp;
        ty += (Math.cos(tx * 0.005 + time * 0.0007 + p.seed) * 120 + p.gy * 60) * amp;
      }
      p.px = p.x;
      p.py = p.y;
      if (reduce) {
        p.x = tx;
        p.y = ty;
      } else {
        p.vx += (tx - p.x) * 0.07;
        p.vy += (ty - p.y) * 0.07;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          const dd = Math.sqrt(d2);
          const force = (1 - dd / POINTER_RADIUS) * 6;
          p.vx += (dx / dd) * force;
          p.vy += (dy / dd) * force;
        }
        p.vx *= 0.76;
        p.vy *= 0.76;
        p.x += p.vx + Math.sin(time * 0.0021 + p.seed) * 0.22;
        p.y += p.vy + Math.cos(time * 0.0017 + p.seed) * 0.22;
      }
      if (p.x < -40 || p.y < -40 || p.x > vw + 40 || p.y > vh + 40) continue;

      let dark = 0;
      for (const r of darks) {
        if (p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom) {
          dark = 1;
          break;
        }
      }
      let x0 = p.px;
      let y0 = p.py;
      const sx = p.x - x0;
      const sy = p.y - y0;
      const sl = sx * sx + sy * sy;
      if (sl > 1600) {
        const k = 40 / Math.sqrt(sl);
        x0 = p.x - sx * k;
        y0 = p.y - sy * k;
      }
      buckets[dark * 6 + p.tone * 2 + p.al].push(x0, y0, p.x + 0.01, p.y);
    }

    // Draw each colour bucket as one path, which is far cheaper than per-particle strokes.
    ctx.clearRect(0, 0, vw, vh);
    ctx.lineWidth = 1.6;
    for (let b = 0; b < 12; b++) {
      const seg = buckets[b];
      if (!seg.length) continue;
      const dark = (b / 6) | 0;
      const tone = ((b % 6) / 2) | 0;
      const al = b % 2;
      const [r, g, bl] = PALETTE[dark][tone];
      ctx.strokeStyle = `rgba(${r},${g},${bl},${ALPHA[al]})`;
      ctx.beginPath();
      for (let j = 0; j < seg.length; j += 4) {
        ctx.moveTo(seg[j], seg[j + 1]);
        ctx.lineTo(seg[j + 2], seg[j + 3]);
      }
      ctx.stroke();
    }
  };

  const onMove = (e: PointerEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  const onLeave = () => {
    mouse.x = -9999;
    mouse.y = -9999;
  };
  let resizeTimer: ReturnType<typeof setTimeout> | undefined;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(prep, 150);
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  window.addEventListener("resize", onResize);
  const ro = "ResizeObserver" in window ? new ResizeObserver(onResize) : null;
  ro?.observe(root);

  const start = () => {
    if (disposed) return;
    prep();
    raf = requestAnimationFrame(frame);
  };
  if (document.fonts?.ready) document.fonts.ready.then(start);
  else start();

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    clearTimeout(resizeTimer);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("resize", onResize);
    ro?.disconnect();
  };
}
