import { heatmapFragmentShader } from '@paper-design/shaders';
import { useContext } from 'react';
import { LIQUID_MATERIALS, resolveMaterial, type LiquidMaterial, type Rgb } from '../materials';
import { LiquidTheme } from '../useLiquidSurface';
import { pickColors, rgba, type EffectColors } from './color';
import type { EffectDef } from './core';
import { EffectView, type EffectBaseProps } from './EffectView';
import { heatMask } from './heatmask';

// One change to Paper Shaders' source: its last clamp has the arguments in the wrong order, which GLSL leaves
// undefined and some drivers turn into a shape that stays dark inside.
const fragment = heatmapFragmentShader.replace('clamp(0., 1., s)', 'clamp(s, 0., 1.)');

export interface HeatmapSettings {
  /** 1 to 10 hex colours from cool to hot, or `theme`. */
  colors: EffectColors;
  /** What cold looks like, a hex colour. `transparent` lets the page through. */
  colorBack: string;
  /** Heat along the inside of the outline, 0..1. */
  contour: number;
  /** Where the heat travels, 0..360 degrees. */
  angle: number;
  /** Grain, 0..1. */
  noise: number;
  /** How much of the shape is hot, 0..1. */
  innerGlow: number;
  /** How far heat spreads around the shape, 0..1. */
  outerGlow: number;
}
const defaults: HeatmapSettings = {
  colors: ['#11206a', '#1f3ba2', '#2f63e7', '#6bd7ff', '#ffe679', '#ff991e', '#ff4c00'], colorBack: '#000000',
  contour: 0.5, angle: 0, noise: 0, innerGlow: 0.5, outerGlow: 0.5,
};
export const HEATMAP_PRESETS = {
  default: defaults,
  sepia: { ...defaults, colors: ['#997f45', '#ffffff'], noise: 0.75 },
  /** A thermal camera at night. */
  infra: { colors: ['#2b0a63', '#8a1691', '#e32d5b', '#ff7a1c', '#ffcb3d', '#fff7da'], colorBack: '#06020f', contour: 0.75, angle: 0, noise: 0.12, innerGlow: 0.5, outerGlow: 0.55 },
  /** Violet dusk into green light. */
  aurora: { colors: ['#23105c', '#5230c9', '#1296a8', '#2beda0', '#e4ffb5'], colorBack: '#03070f', contour: 0.85, angle: 25, noise: 0.2, innerGlow: 0.45, outerGlow: 0.6 },
  /** Ink on paper, glowing only where it is hottest. */
  mono: { colors: ['#e0dbd1', '#b5afa6', '#6f6965', '#2a2627', '#ff4f17'], colorBack: '#f4f1ea', contour: 0.7, angle: 0, noise: 0.35, innerGlow: 0.55, outerGlow: 0.45 },
} as const satisfies Record<string, HeatmapSettings>;
export type HeatmapPresetName = keyof typeof HEATMAP_PRESETS;

const clamp = (x: number, a = 0, b = 1): number => Math.max(a, Math.min(b, x));

const def: EffectDef<HeatmapSettings> = {
  name: 'heatmap', fragment, start: 3, defaults, scale: 0.7, shapes: {}, mipmap: true,
  prepare: heatMask,
  uniforms: (p, theme) => {
    const c = pickColors(p.colors, theme, 6).slice(0, 10);
    return {
      u_colors: c.map(rgba), u_colorsCount: c.length, u_colorBack: rgba(p.colorBack),
      u_contour: p.contour, u_angle: p.angle, u_noise: p.noise, u_innerGlow: p.innerGlow, u_outerGlow: p.outerGlow,
    };
  },
  // A warm hand: it adds heat, and the waves lean towards it.
  touch: (p, { x, y, near, press }) => {
    const warm = clamp(near), flare = clamp(press, -0.3, 1.3), a = (p.angle * Math.PI) / 180;
    // How far the pointer sits to the side of the way the heat travels.
    const side = clamp(2 * (x * Math.cos(a) + y * Math.sin(a)), -1, 1);
    return {
      ...p,
      angle: p.angle + 40 * side * warm,
      contour: Math.max(0, p.contour + 0.22 * warm + 0.35 * flare),
      innerGlow: Math.max(0, p.innerGlow + 0.1 * warm + 0.3 * flare),
      outerGlow: Math.max(0, p.outerGlow + 0.12 * warm + 0.22 * flare),
    };
  },
};

export interface LiquidHeatmapProps extends EffectBaseProps, Partial<HeatmapSettings> {
  /** Settings to start from. Any other prop replaces its own. */
  preset?: HeatmapPresetName;
}
/** Heat travelling through a shape, a logo or words. */
export function LiquidHeatmap({ preset = 'default', colors, colorBack, contour, angle, noise, innerGlow, outerGlow, ...rest }: LiquidHeatmapProps) {
  const base: HeatmapSettings = HEATMAP_PRESETS[preset], theme = resolveMaterial(useContext(LiquidTheme));
  const params: HeatmapSettings = {
    colors: colors ?? base.colors, colorBack: colorBack ?? base.colorBack, contour: contour ?? base.contour, angle: angle ?? base.angle,
    noise: noise ?? base.noise, innerGlow: innerGlow ?? base.innerGlow, outerGlow: outerGlow ?? base.outerGlow,
  };
  const still = `radial-gradient(closest-side, ${[...pickColors(params.colors, theme, 6)].reverse().join(', ')}, ${params.colorBack})`;
  return <EffectView {...rest} def={def} params={params} still={still} />;
}

export interface HeatmapOptions extends Partial<Omit<HeatmapSettings, 'colors'>> {
  preset?: HeatmapPresetName;
  colors?: readonly string[];
  /** 1 is the normal pace. */
  speed?: number;
}
const luma = (c: Rgb): number => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const vivid = (c: Rgb): number => Math.max(...c) - Math.min(...c);
const most = (list: readonly Rgb[], by: (c: Rgb) => number): Rgb => list.reduce((a, b) => (by(b) > by(a) ? b : a));

/** The same heat as a material, for any liquid part: `<LiquidTheme.Provider value={heatmap({ preset: 'infra' })}>`. */
export function heatmap({ preset = 'default', speed = 1, ...own }: HeatmapOptions = {}): LiquidMaterial {
  const p: HeatmapSettings = { ...HEATMAP_PRESETS[preset] };
  for (const [k, v] of Object.entries(own)) if (v !== undefined) Object.assign(p, { [k]: v });
  const back = rgba(p.colorBack), cold: Rgb = [back[0], back[1], back[2]];
  const over = (hex: string): Rgb => { const [r, g, b, a] = rgba(hex); return [cold[0] + (r - cold[0]) * a, cold[1] + (g - cold[1]) * a, cold[2] + (b - cold[2]) * a]; };
  const all = pickColors(p.colors, LIQUID_MATERIALS.silver).map(over);
  // A look holds 8 colours and the first is the cold one, so longer lists are thinned out evenly.
  const inks = all.length > 7 ? Array.from({ length: 7 }, (_, i) => all[Math.round((i * (all.length - 1)) / 6)]) : all;
  const half = Math.ceil(inks.length / 2);
  return {
    ...LIQUID_MATERIALS.silver, speed,
    light: most(inks, luma), dark: most([cold, ...inks], (c) => -luma(c)),
    accent: [most(inks.slice(-half), vivid), most(inks.slice(0, half), vivid)],
    look: { kind: 'heatmap', colors: [cold, ...inks], set: [p.contour, (p.angle * Math.PI) / 180, p.noise, p.innerGlow, p.outerGlow] },
  };
}
