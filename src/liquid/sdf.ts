/** Signed distance fields from any alpha mask, for logos and glyphs. */
const INF = 1e20;

/** Exact squared distance transform, one dimension (Felzenszwalb & Huttenlocher). */
function edt1d(f: Float64Array, n: number, d: Float64Array, v: Int32Array, z: Float64Array): void {
  let k = 0;
  v[0] = 0; z[0] = -INF; z[1] = INF;
  for (let q = 1; q < n; q++) {
    let s: number;
    do {
      const r = v[k];
      s = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r);
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q; z[k] = s; z[k + 1] = INF;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    d[q] = (q - v[k]) ** 2 + f[v[k]];
  }
}
function edt(grid: Float64Array, w: number, h: number): void {
  const n = Math.max(w, h);
  const f = new Float64Array(n), d = new Float64Array(n), z = new Float64Array(n + 1), v = new Int32Array(n);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = grid[y * w + x];
    edt1d(f, h, d, v, z);
    for (let y = 0; y < h; y++) grid[y * w + x] = d[y];
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = grid[y * w + x];
    edt1d(f, w, d, v, z);
    for (let x = 0; x < w; x++) grid[y * w + x] = d[x];
  }
}

/**
 * Paint a mask and measure it. `paint` draws opaque shapes in CSS px.
 * Distances come back in CSS px, negative inside.
 */
export function buildSdf(
  width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void, resolution = 4
): { data: Float32Array; width: number; height: number } | null {
  const scale = Math.min(resolution, 768 / Math.max(width, height));
  const w = Math.max(2, Math.round(width * scale)), h = Math.max(2, Math.round(height * scale));
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(w / width, h / height);
  paint(ctx);
  const px = ctx.getImageData(0, 0, w, h).data;
  const outer = new Float64Array(w * h), inner = new Float64Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const a = px[i * 4 + 3] / 255;
    outer[i] = a >= 1 ? 0 : a <= 0 ? INF : Math.max(0, 0.5 - a) ** 2;
    inner[i] = a >= 1 ? INF : a <= 0 ? 0 : Math.max(0, a - 0.5) ** 2;
  }
  edt(outer, w, h);
  edt(inner, w, h);
  const data = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) data[i] = (Math.sqrt(outer[i]) - Math.sqrt(inner[i])) / scale;
  // Pixel stair-steps in the mask would show up as rays in the reflection.
  smooth(data, w, h, Math.max(1, Math.round(scale * 0.8)));
  return { data, width: w, height: h };
}

/** Three box blurs, close to a gaussian. Distances are smooth, so edges barely move. */
function smooth(data: Float32Array, w: number, h: number, r: number): void {
  const tmp = new Float32Array(data.length);
  const pass = (src: Float32Array, dst: Float32Array, n: number, lines: number, step: number, line: number) => {
    for (let l = 0; l < lines; l++) {
      const o = l * line, end = o + (n - 1) * step;
      let sum = 0;
      for (let i = -r; i <= r; i++) sum += src[Math.max(o, Math.min(end, o + i * step))];
      for (let i = o, a = o + (r + 1) * step, b = o - r * step; i <= end; i += step, a += step, b += step) {
        dst[i] = sum / (2 * r + 1);
        sum += src[a < end ? a : end] - src[b > o ? b : o];
      }
    }
  };
  for (let k = 0; k < 3; k++) { pass(data, tmp, w, h, 1, w); pass(tmp, data, h, w, w, 1); }
}
