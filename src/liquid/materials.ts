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
}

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
