import type { LiquidLook } from './effects/looks';

/** Look of one liquid surface. Unlike MetalFx presets, each surface has its own. */
export interface LiquidMaterial {
  /** Bright and dark ends of the reflection, RGB 0..1. */
  light: readonly [number, number, number];
  dark: readonly [number, number, number];
  /** Red/blue channel split, 0 = neutral steel, 1 = strongly iridescent. */
  dispersion: number;
  /** Reflection bands across the surface. */
  repetition: number;
  /** Blur between bands, 0..1. */
  softness: number;
  /** Noise warp of the bands, 0..1. */
  distortion: number;
  /** Ambient flow speed. 0 = still. */
  speed: number;
  /** Up to two colours that run through the metal like ink. */
  accent?: readonly [Rgb, Rgb];
  /** How much of the metal the accents cover, 0..1. */
  accentAmount?: number;
  /** Colours the surface with one of the effects instead of metal: see `heatmap()`, `gemSmoke()` and `molten()`. */
  look?: LiquidLook;
}
export type Rgb = readonly [number, number, number];

export type LiquidMaterialName = 'silver' | 'graphite' | 'chromatic' | 'gold';

export const LIQUID_MATERIALS: Readonly<Record<LiquidMaterialName, LiquidMaterial>> = Object.freeze({
  silver: { light: [0.97, 0.98, 1], dark: [0.13, 0.14, 0.16], dispersion: 0.12, repetition: 1.5, softness: 0.35, distortion: 0.35, speed: 1 },
  graphite: { light: [0.62, 0.64, 0.68], dark: [0.06, 0.065, 0.075], dispersion: 0.08, repetition: 1.4, softness: 0.45, distortion: 0.35, speed: 0.8 },
  chromatic: { light: [0.96, 0.98, 1], dark: [0.1, 0.1, 0.16], dispersion: 0.8, repetition: 1.6, softness: 0.4, distortion: 0.45, speed: 1 },
  gold: { light: [1, 0.93, 0.74], dark: [0.27, 0.16, 0.05], dispersion: 0.1, repetition: 1.5, softness: 0.4, distortion: 0.35, speed: 0.85 },
});

export function resolveMaterial(m: LiquidMaterialName | LiquidMaterial = 'silver'): LiquidMaterial {
  return typeof m === 'string' ? LIQUID_MATERIALS[m] : m;
}

/** `#rgb` or `#rrggbb` to 0..1 channels. Anything else falls back to white. */
export function hexToUnit(hex: string): Rgb {
  const m = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex.trim());
  if (!m) return [1, 1, 1];
  const h = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as unknown as Rgb;
}

export interface LiquidMetalOptions extends Partial<Omit<LiquidMaterial, 'accent'>> {
  /** Metal to start from. Default `silver`. */
  metal?: LiquidMaterialName;
  /** One or two hex colours that flow through it. */
  accent?: string | readonly [string, string];
}

/** Mix your own metal: `liquidMetal({ metal: 'graphite', accent: ['#4f7cff', '#c05cff'] })`. */
export function liquidMetal({ metal = 'silver', accent, ...rest }: LiquidMetalOptions = {}): LiquidMaterial {
  const mixed: LiquidMaterial = { ...LIQUID_MATERIALS[metal], ...rest };
  if (accent === undefined) return mixed;
  const [a, b] = typeof accent === 'string' ? [accent, accent] : accent;
  return { ...mixed, accent: [hexToUnit(a), hexToUnit(b)], accentAmount: rest.accentAmount ?? 0.6 };
}

const lift = (from: Rgb, to: Rgb, t: number): Rgb => [0, 1, 2].map((i) => from[i] + (to[i] - from[i]) * t) as unknown as Rgb;

/** A paler, softer version that dark text stays readable on. */
export function brushed(m: LiquidMaterial): LiquidMaterial {
  const white: Rgb = [1, 1, 1];
  return {
    ...m, dark: lift(m.dark, lift(m.light, white, 0.3), 0.66), light: lift(m.light, white, 0.3), softness: 0.9, dispersion: m.dispersion * 0.5,
    look: m.look && { ...m.look, pale: 0.5 },
    accent: m.accent && [lift(m.accent[0], white, 0.42), lift(m.accent[1], white, 0.42)],
  };
}

/** Ready-made pairs of accent colours: `liquidMetal({ accent: LIQUID_ACCENTS.aurora })`. */
export const LIQUID_ACCENTS = {
  aurora: ['#19e6b1', '#5b6cff'],
  ember: ['#ff4d1c', '#ffb224'],
  ocean: ['#12c8ff', '#2453ff'],
  orchid: ['#ff4fa3', '#8a4dff'],
  acid: ['#c9ff2e', '#17c964'],
} as const satisfies Readonly<Record<string, readonly [string, string]>>;
export type LiquidAccentName = keyof typeof LIQUID_ACCENTS;
