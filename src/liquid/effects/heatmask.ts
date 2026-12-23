/**
 * MODIFIED FILE NOTICE (Apache-2.0 §4b): the layout and the three blurs are
 * adapted from Paper Shaders' `toProcessedHeatmap`, Copyright (c) Paper
 * Design, Inc., Apache-2.0. Changes: works on a painted canvas instead of
 * loading a file, at about half the size with running sums, the wide blurs on
 * coarser grids, and returns pixels instead of a PNG.
 */

/** Long side of the shape, px. The original uses 1000, and all radii scale with it. */
const LONG = 512;

/** Box blur along rows. Outside the sheet there is no ink. */
function blurRows(a: Float32Array, w: number, h: number, r: number): void {
  const line = new Float32Array(w), k = 1 / (2 * r + 1);
  for (let y = 0; y < h; y++) {
    const at = y * w;
    let sum = 0;
    for (let x = 0; x < w; x++) line[x] = a[at + x];
    for (let x = 0; x < r; x++) sum += line[x];
    for (let x = 0; x < w; x++) {
      if (x + r < w) sum += line[x + r];
      a[at + x] = sum * k;
      if (x >= r) sum -= line[x - r];
    }
  }
}
/** The same down the columns, a whole row at a time to stay in cache. */
function blurColumns(a: Float32Array, w: number, h: number, r: number): void {
  const from = a.slice(), sum = new Float32Array(w), k = 1 / (2 * r + 1);
  const add = (y: number, sign: number) => { for (let x = 0, at = y * w; x < w; x++) sum[x] += sign * from[at + x]; };
  for (let y = 0; y < r; y++) add(y, 1);
  for (let y = 0; y < h; y++) {
    if (y + r < h) add(y + r, 1);
    for (let x = 0, at = y * w; x < w; x++) a[at + x] = sum[x] * k;
    if (y >= r) add(y - r, -1);
  }
}
function blur(a: Float32Array, w: number, h: number, r: number, passes: number): Float32Array {
  for (let i = 0; i < passes; i++) { blurRows(a, w, h, r); blurColumns(a, w, h, r); }
  return a;
}
/** Averages blocks of `by` x `by`. The sides are multiples of it. */
function shrink(a: Float32Array, w: number, h: number, by: number): Float32Array {
  const sw = w / by, out = new Float32Array(sw * (h / by)), k = 1 / (by * by);
  for (let y = 0; y < h; y++) for (let x = 0, at = Math.floor(y / by) * sw; x < w; x++) out[at + Math.floor(x / by)] += a[y * w + x] * k;
  return out;
}
/** Reads a shrunk grid back at full size, smoothly, into one channel of `px`, as light on ink. */
function spread(small: Float32Array, by: number, w: number, h: number, px: Uint8ClampedArray, channel: number): void {
  const sw = w / by, sh = h / by;
  const left = new Int32Array(w), right = new Int32Array(w), part = new Float32Array(w);
  for (let x = 0; x < w; x++) {
    const f = Math.max(0, Math.min(sw - 1, (x + 0.5) / by - 0.5));
    left[x] = Math.floor(f); right[x] = Math.min(sw - 1, left[x] + 1); part[x] = f - left[x];
  }
  for (let y = 0; y < h; y++) {
    const f = Math.max(0, Math.min(sh - 1, (y + 0.5) / by - 0.5)), top = Math.floor(f), v = f - top;
    const a = top * sw, b = Math.min(sh - 1, top + 1) * sw;
    for (let x = 0; x < w; x++) {
      const l = left[x], r = right[x], u = part[x];
      const up = small[a + l] + (small[a + r] - small[a + l]) * u, down = small[b + l] + (small[b + r] - small[b + l]) * u;
      px[(y * w + x) * 4 + channel] = 255 - (up + (down - up) * v);
    }
  }
}

/** Red: the shape with a soft outline. Green: a wide blur, for the glow around it. Blue: a narrow one, for its rim. */
export function heatMask(mask: HTMLCanvasElement): ImageData {
  const k = LONG / Math.max(mask.width, mask.height), iw = Math.max(1, Math.round(mask.width * k)), ih = Math.max(1, Math.round(mask.height * k));
  // The shader expects this much empty border: 3/8 of the long side, all round.
  const pad = LONG * 0.375, w = Math.ceil((iw + 2 * pad) / 4) * 4, h = Math.ceil((ih + 2 * pad) / 4) * 4;
  const sheet = document.createElement('canvas');
  sheet.width = w; sheet.height = h;
  const ctx = sheet.getContext('2d', { willReadFrequently: true });
  if (!ctx) return new ImageData(w, h);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(mask, (w - iw) / 2, (h - ih) / 2, iw, ih);
  const img = ctx.getImageData(0, 0, w, h), px = img.data, ink = new Float32Array(w * h);
  // How dark each pixel is on white paper, as in the original.
  let dark = 0, solid = 0;
  for (let i = 0; i < ink.length; i++) {
    const p = i * 4, a = px[p + 3];
    if (!a) continue;
    ink[i] = (a / 255) * (255 - 0.299 * px[p] - 0.587 * px[p + 1] - 0.114 * px[p + 2]);
    dark += ink[i]; solid += a;
  }
  // A white logo would vanish on white paper, so there its outline counts instead.
  if (dark < solid * 0.08) for (let i = 0; i < ink.length; i++) ink[i] = px[i * 4 + 3];
  const fine = shrink(ink, w, h, 2), coarse = shrink(fine, w / 2, h / 2, 2);
  const soft = (share: number, by: number) => Math.max(1, Math.round((share * LONG) / by));
  spread(blur(coarse, w / 4, h / 4, soft(0.15, 4), 3), 4, w, h, px, 1);
  spread(blur(fine, w / 2, h / 2, soft(0.018, 2), 3), 2, w, h, px, 2);
  blur(ink, w, h, soft(0.005, 1), 1);
  for (let i = 0; i < ink.length; i++) { px[i * 4] = 255 - ink[i]; px[i * 4 + 3] = 255; }
  return img;
}
