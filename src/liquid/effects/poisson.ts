/**
 * MODIFIED FILE NOTICE (Apache-2.0 §4b): the mask layout and the Poisson
 * solve are adapted from Paper Shaders' `toProcessedLiquidMetal` and
 * `toProcessedGemSmoke`, Copyright (c) Paper Design, Inc., Apache-2.0.
 * Changes: works on a painted canvas instead of loading a file, in one pass
 * over typed arrays, and returns pixels instead of a PNG.
 */

/** Red: 1 at the edge, falling to 0 deep inside. Green: coverage. `pad` is the empty border, as a share of the size. */
export function roundMask(mask: HTMLCanvasElement, pad = 0, iterations = 48): ImageData {
  const w = mask.width, h = mask.height, sheet = document.createElement('canvas');
  sheet.width = w; sheet.height = h;
  const ctx = sheet.getContext('2d', { willReadFrequently: true });
  if (!ctx) return new ImageData(w, h);
  ctx.drawImage(mask, w * pad, h * pad, w * (1 - 2 * pad), h * (1 - 2 * pad));
  const img = ctx.getImageData(0, 0, w, h), px = img.data, u = new Float32Array(w * h);
  // Pixels fully surrounded by the shape. The rest stay at 0, the edge.
  const cells = new Int32Array(w * h), counts = [0, 0];
  let n = 0;
  for (const colour of [0, 1]) {
    for (let y = 1; y < h - 1; y++) for (let x = 1 + ((y + 1 + colour) & 1); x < w - 1; x += 2) {
      const i = y * w + x;
      if (px[i * 4 + 3] && px[i * 4 - 1] && px[i * 4 + 7] && px[(i - w) * 4 + 3] && px[(i + w) * 4 + 3]) cells[n++] = i;
    }
    counts[colour] = n;
  }
  // Over-relaxed, one checkerboard colour at a time.
  for (let k = 0; k < iterations; k++) for (let j = 0; j < counts[1]; j++) {
    const i = cells[j];
    u[i] = 1.9 * 0.25 * (0.01 + u[i - 1] + u[i + 1] + u[i - w] + u[i + w]) - 0.9 * u[i];
  }
  let max = 1e-6;
  for (let j = 0; j < n; j++) if (u[cells[j]] > max) max = u[cells[j]];
  for (let i = 0; i < w * h; i++) {
    const a = px[i * 4 + 3];
    px[i * 4] = a ? 255 * (1 - Math.max(0, u[i]) / max) : 255;
    px[i * 4 + 1] = a;
    px[i * 4 + 2] = px[i * 4 + 3] = 255;
  }
  return img;
}
