/**
 * Shape "sources" for the particle field. Each source draws a filled shape into
 * a 2D context of size W×H; the engine samples the filled pixels as targets.
 */
export type ShapeSource = (g: CanvasRenderingContext2D, W: number, H: number) => void;

/** A word drawn as large display type, sized to fit the slot. */
/** Caps how large any shape can render, so a bigger slot doesn't balloon the particle cluster. */
const MAX_SHAPE_SPAN = 190;

export function textShape(word: string): ShapeSource {
  return (g, W, H) => {
    const fs = Math.min(H * 0.95, W / (Math.max(word.length, 1.6) * 0.58), MAX_SHAPE_SPAN);
    const family = getComputedStyle(document.documentElement).getPropertyValue("--font-jakarta").trim() || "sans-serif";
    // Bold rather than extra-bold: thinner letters read cleaner as dots.
    g.font = `700 ${fs}px ${family}, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(word, W / 2, H / 2 + fs * 0.03);
  };
}

const geo = (W: number, H: number) => ({ cx: W / 2, cy: H / 2, r: Math.min(Math.min(W, H) * 0.4, MAX_SHAPE_SPAN * 0.55) });

const circle = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
};

const roundRect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  if (g.roundRect) g.roundRect(x, y, w, h, r);
  else g.rect(x, y, w, h);
  g.fill();
};

/** Runs `draw` in erase mode, to punch holes in a shape. */
const cut = (g: CanvasRenderingContext2D, draw: () => void) => {
  g.globalCompositeOperation = "destination-out";
  draw();
  g.globalCompositeOperation = "source-over";
};

export const shapes = {
  pin: ((g, W, H) => {
    const { cx, cy, r } = geo(W, H);
    const R = r * 0.62;
    const py = cy - r * 0.3;
    circle(g, cx, py, R);
    g.beginPath();
    g.moveTo(cx - R * 0.88, py + R * 0.45);
    g.lineTo(cx + R * 0.88, py + R * 0.45);
    g.lineTo(cx, cy + r * 0.95);
    g.closePath();
    g.fill();
    cut(g, () => circle(g, cx, py, R * 0.42));
  }) satisfies ShapeSource,

  monitor: ((g, W, H) => {
    const { cx, cy, r } = geo(W, H);
    const w = r * 2.3;
    const h = r * 1.45;
    const x = cx - w / 2;
    const y = cy - r * 0.95;
    roundRect(g, x, y, w, h, r * 0.1);
    cut(g, () => roundRect(g, x + r * 0.12, y + r * 0.12, w - r * 0.24, h - r * 0.24, r * 0.04));
    roundRect(g, x + r * 0.32, y + r * 0.34, w * 0.5, r * 0.14, r * 0.05);
    roundRect(g, x + r * 0.32, y + r * 0.6, w * 0.34, r * 0.1, r * 0.04);
    roundRect(g, x + r * 0.32, y + r * 0.86, r * 0.5, r * 0.2, r * 0.08);
    roundRect(g, cx - r * 0.12, y + h, r * 0.24, r * 0.3, 0);
    roundRect(g, cx - r * 0.5, y + h + r * 0.3, r, r * 0.12, r * 0.06);
  }) satisfies ShapeSource,

  target: ((g, W, H) => {
    const { cx, cy, r } = geo(W, H);
    circle(g, cx, cy, r);
    cut(g, () => circle(g, cx, cy, r * 0.76));
    circle(g, cx, cy, r * 0.52);
    cut(g, () => circle(g, cx, cy, r * 0.3));
    circle(g, cx, cy, r * 0.13);
  }) satisfies ShapeSource,

  chat: ((g, W, H) => {
    const { cx, cy, r } = geo(W, H);
    const w = r * 2.2;
    const h = r * 1.45;
    const x = cx - w / 2;
    const y = cy - r * 0.9;
    roundRect(g, x, y, w, h, r * 0.32);
    g.beginPath();
    g.moveTo(x + w * 0.22, y + h - 2);
    g.lineTo(x + w * 0.14, y + h + r * 0.45);
    g.lineTo(x + w * 0.46, y + h - 2);
    g.closePath();
    g.fill();
    cut(g, () => {
      circle(g, cx - r * 0.55, y + h / 2, r * 0.15);
      circle(g, cx, y + h / 2, r * 0.15);
      circle(g, cx + r * 0.55, y + h / 2, r * 0.15);
    });
  }) satisfies ShapeSource,

  phone: ((g, W, H) => {
    const { cx, cy, r } = geo(W, H);
    const w = r * 1.2;
    const h = r * 2.15;
    const x = cx - w / 2;
    const y = cy - h / 2;
    roundRect(g, x, y, w, h, r * 0.2);
    cut(g, () => roundRect(g, x + r * 0.1, y + r * 0.24, w - r * 0.2, h - r * 0.48, r * 0.06));
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 3; j++) {
        roundRect(g, x + r * 0.24 + i * r * 0.42, y + r * 0.42 + j * r * 0.42, r * 0.3, r * 0.3, r * 0.08);
      }
    }
  }) satisfies ShapeSource,

  stars: ((g, W, H) => {
    const r = Math.min(H * 0.32, W / 12);
    const gap = r * 2.3;
    const x0 = W / 2 - gap * 2;
    const cy = H / 2;
    for (let k = 0; k < 5; k++) {
      const cx = x0 + gap * k;
      g.beginPath();
      for (let q = 0; q < 10; q++) {
        const a = -Math.PI / 2 + (q * Math.PI) / 5;
        const rad = q % 2 ? r * 0.45 : r;
        const px = cx + Math.cos(a) * rad;
        const py = cy + Math.sin(a) * rad;
        if (q) g.lineTo(px, py);
        else g.moveTo(px, py);
      }
      g.closePath();
      g.fill();
    }
  }) satisfies ShapeSource,

  chart: ((g, W, H) => {
    const base = H * 0.9;
    const bw = Math.min(W / 9, H * 0.22);
    const gap = bw * 0.55;
    const total = bw * 6 + gap * 5;
    const x0 = W / 2 - total / 2;
    [0.22, 0.34, 0.3, 0.5, 0.66, 0.84].forEach((t, k) => {
      const h = H * 0.78 * t;
      roundRect(g, x0 + k * (bw + gap), base - h, bw, h, bw * 0.18);
    });
    roundRect(g, x0 - bw * 0.3, base + 2, total + bw * 0.6, Math.max(3, H * 0.025), 2);
  }) satisfies ShapeSource,
};
