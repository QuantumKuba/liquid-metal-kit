/** Paints whatever an effect should fill, black on clear, ready to be prepared for its shader. */
import type { EffectShape } from './core';

export interface EffectSource {
  /** An image address or file. Its transparent parts stay empty. Other sites have to allow it (CORS). */
  image?: string | Blob;
  /** SVG path data, with the size of its coordinate space. */
  path?: string;
  viewBox?: readonly [number, number];
  /** Words, set in `font` (a CSS font without the size, such as `800 Inter`). */
  text?: string;
  font?: string;
  shape?: EffectShape;
}
/** Long side of a mask, px. Enough for a crisp edge at the sizes effects are drawn. */
const SIZE = 640;

function sheet(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  const c = document.createElement('canvas'), k = SIZE / Math.max(w, h);
  c.width = Math.max(8, Math.round(w * k));
  c.height = Math.max(8, Math.round(h * k));
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx?.scale(c.width / w, c.height / h);
  return ctx ? [c, ctx] : null;
}
function shapePath(shape: EffectShape): Path2D {
  const p = new Path2D();
  if (shape === 'diamond') { p.moveTo(50, 2); p.arcTo(98, 50, 50, 98, 5); p.arcTo(50, 98, 2, 50, 5); p.arcTo(2, 50, 50, 2, 5); p.arcTo(50, 2, 98, 50, 5); p.closePath(); }
  else if (shape === 'ring') { p.arc(50, 50, 47, 0, 7); p.moveTo(76, 50); p.arc(50, 50, 26, 0, -7, true); }
  else if (shape === 'drop') { p.moveTo(50, 3); p.bezierCurveTo(56, 24, 84, 42, 84, 65); p.bezierCurveTo(84, 85, 69, 97, 50, 97); p.bezierCurveTo(31, 97, 16, 85, 16, 65); p.bezierCurveTo(16, 42, 44, 24, 50, 3); }
  else if (shape === 'daisy') {
    for (let i = 0; i <= 180; i++) { const a = (i / 180) * Math.PI * 2, r = 25 + 22 * Math.abs(Math.cos(a * 3)) ** 0.7; p.lineTo(50 + r * Math.cos(a), 50 + r * Math.sin(a)); }
  } else if (shape === 'metaballs') { for (const [x, y, r] of [[36, 38, 25], [66, 34, 18], [60, 66, 24], [30, 70, 13]]) { p.moveTo(x + r, y); p.arc(x, y, r, 0, 7); } }
  else if (shape === 'none') p.rect(0, 0, 100, 100);
  else p.arc(50, 50, 47, 0, 7);
  return p;
}

/** Same source, same key. Files have none and are never kept. */
export function sourceKey(s: EffectSource): string | null {
  return typeof s.image === 'object' ? null : JSON.stringify([s.image, s.path, s.viewBox, s.text, s.font, s.shape]);
}
export async function paintSource(s: EffectSource): Promise<HTMLCanvasElement | null> {
  if (s.image) {
    const url = typeof s.image === 'string' ? s.image : URL.createObjectURL(s.image);
    try {
      const img = new Image();
      if (!url.startsWith('data:') && !url.startsWith('blob:')) img.crossOrigin = 'anonymous';
      img.src = url;
      await img.decode();
      const w = img.naturalWidth || 300, h = img.naturalHeight || 300, made = sheet(w, h);
      made?.[1].drawImage(img, 0, 0, w, h);
      return made?.[0] ?? null;
    } finally { if (typeof s.image !== 'string') URL.revokeObjectURL(url); }
  }
  if (s.path) {
    const [w, h] = s.viewBox ?? [24, 24], made = sheet(w, h);
    made?.[1].fill(new Path2D(s.path), 'evenodd');
    return made?.[0] ?? null;
  }
  if (s.text) {
    const m = /^(.*?)\s*([^\d\s].*)$/.exec(s.font ?? '800 Inter, system-ui, sans-serif'), font = `${m?.[1] || 800} 200px ${m?.[2] ?? 'system-ui'}`;
    await document.fonts?.load(font, s.text).catch(() => {});
    const probe = document.createElement('canvas').getContext('2d');
    if (!probe) return null;
    probe.font = font;
    const t = probe.measureText(s.text), l = t.actualBoundingBoxLeft + 6, w = l + t.actualBoundingBoxRight + 6, top = t.actualBoundingBoxAscent + 6;
    const made = sheet(w, top + t.actualBoundingBoxDescent + 6);
    if (made) { made[1].font = font; made[1].fillText(s.text, l, top); }
    return made?.[0] ?? null;
  }
  const made = sheet(100, 100);
  made?.[1].fill(shapePath(s.shape ?? 'circle'));
  return made?.[0] ?? null;
}
