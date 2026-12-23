import { hexToUnit, type LiquidMaterial, type Rgb } from '../materials';

/** `#rgb`, `#rrggbb` or `#rrggbbaa` as the four channels Paper Shaders takes. */
export function rgba(c: string): [number, number, number, number] {
  const hex = c.trim().replace('#', '');
  if (hex === 'transparent') return [0, 0, 0, 0];
  const long = hex.length === 8;
  return [...hexToUnit(long ? hex.slice(0, 6) : hex), long ? parseInt(hex.slice(6), 16) / 255 : 1] as [number, number, number, number];
}
export const toHex = (c: Rgb): string => `#${c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('')}`;
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as unknown as Rgb;

/** `theme` stands for the colours of the surrounding `LiquidTheme`. */
export type EffectColors = readonly string[] | 'theme';

/** Dark to light through a metal's own accents, or its steel where it has none. */
export function themeRamp(m: LiquidMaterial, steps = 5): Rgb[] {
  const [a, b] = m.accent ?? [mix(m.dark, m.light, 0.35), mix(m.dark, m.light, 0.75)];
  const stops: Rgb[] = [mix([0, 0, 0], b, 0.35), b, a, mix(a, [1, 1, 1], 0.45), mix(a, [1, 1, 1], 0.9)];
  return Array.from({ length: steps }, (_, i) => {
    const x = (i / Math.max(1, steps - 1)) * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(x));
    return mix(stops[k], stops[k + 1], x - k);
  });
}
export const pickColors = (c: EffectColors, m: LiquidMaterial, steps?: number): string[] => (c === 'theme' ? themeRamp(m, steps).map(toHex) : [...c]);
