/**
 * Paper Shaders' `gemSmoke` (Copyright (c) Paper Design, Inc., Apache-2.0),
 * run unmodified: smoke that swirls in a glassy shape and leaks out around it.
 */
import { gemSmokeFragmentShader } from '@paper-design/shaders';
import { useContext } from 'react';
import { LIQUID_MATERIALS, resolveMaterial, type LiquidMaterial, type Rgb } from '../materials';
import { LiquidTheme } from '../useLiquidSurface';
import { pickColors, rgba, type EffectColors } from './color';
import type { EffectDef } from './core';
import { EffectView, type EffectBaseProps } from './EffectView';
import { roundMask } from './poisson';

export interface GemSmokeSettings {
  /** Smoke from thin to dense, 1 to 6 colours, or `theme`. */
  colors: EffectColors;
  /** Behind everything. `#rrggbbaa` or `transparent` lets the page through. */
  colorBack: string;
  /** What the gem itself is made of, under the smoke. */
  colorInner: string;
  /** How much the smoke curls inside the shape, 0..1. */
  innerDistortion: number;
  /** How much it curls outside the shape, 0..1. */
  outerDistortion: number;
  /** Smoke around the shape, 0..1. */
  outerGlow: number;
  /** Smoke within the shape, 0..1. */
  innerGlow: number;
  /** Moves the smoke inside up or down, -1..1. */
  offset: number;
  /** Which way it rises, 0..360 degrees. */
  angle: number;
  /** Size of the cloud against the shape, 0..1. */
  size: number;
}
/** Paper Shaders' four, and `opal`. */
export const GEM_SMOKE_PRESETS = {
  default: { colors: ['#333333', '#e7e6df'], colorBack: '#f0efea', colorInner: '#fafaf5', innerDistortion: 0.8, outerDistortion: 0.6, outerGlow: 0.55, innerGlow: 1, offset: 0, angle: 0, size: 0.8 },
  fire: { colors: ['#fe5b16', '#f7ff61', '#ffffff'], colorBack: '#000000', colorInner: '#000000', innerDistortion: 0.6, outerDistortion: 0.8, outerGlow: 1, innerGlow: 0.65, offset: 0, angle: 0, size: 0.8 },
  fluorescent: { colors: ['#2fb64c', '#cdff61', '#ffffff'], colorBack: '#000000', colorInner: '#000000', innerDistortion: 1, outerDistortion: 0.8, outerGlow: 0, innerGlow: 1, offset: 0, angle: 0, size: 0.8 },
  infrared: { colors: ['#ff9900', '#fff67a', '#dcff52', '#00ffbb', '#0077ff'], colorBack: '#cd28dc', colorInner: '#00000000', innerDistortion: 1, outerDistortion: 1, outerGlow: 1, innerGlow: 1, offset: 0.2, angle: 0, size: 1 },
  opal: { colors: ['#5b4bff', '#ff6fb5', '#ffc38a', '#a5ffe4', '#ffffff'], colorBack: '#07060f', colorInner: '#1a1150', innerDistortion: 0.7, outerDistortion: 0.65, outerGlow: 0.85, innerGlow: 1, offset: 0.1, angle: 20, size: 1 },
} as const satisfies Record<string, GemSmokeSettings>;
export type GemSmokePreset = keyof typeof GEM_SMOKE_PRESETS;

/** The shader has room for this many. */
const MOST = 6;
const clamp = (x: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
/** `base` with every setting that was really given. */
function merge(base: GemSmokeSettings, own: Partial<GemSmokeSettings>): GemSmokeSettings {
  const out = { ...base, ...Object.fromEntries(Object.entries(own).filter(([, v]) => v !== undefined)) };
  return out.colors.length ? out : { ...out, colors: base.colors };
}

const def: EffectDef<GemSmokeSettings> = {
  name: 'gemSmoke', fragment: gemSmokeFragmentShader, defaults: GEM_SMOKE_PRESETS.default, scale: 0.62,
  shapes: { none: 0, circle: 1, daisy: 2, diamond: 3, metaballs: 4 },
  // The shader zooms in by 5%, which takes this border off again.
  prepare: (mask) => roundMask(mask, 0.025),
  uniforms: (p, theme) => {
    const c = pickColors(p.colors, theme).slice(0, MOST);
    return {
      u_colors: c.map(rgba), u_colorsCount: c.length, u_colorBack: rgba(p.colorBack), u_colorInner: rgba(p.colorInner),
      u_innerDistortion: p.innerDistortion, u_outerDistortion: p.outerDistortion, u_outerGlow: p.outerGlow, u_innerGlow: p.innerGlow,
      u_offset: p.offset, u_angle: p.angle, u_size: p.size,
    };
  },
  touch: (p, { x, y, near, press }) => {
    const push = Math.max(0, press);
    return {
      ...p,
      // Past 1 the curls get finer than a pixel and turn to noise.
      innerDistortion: Math.max(p.innerDistortion, Math.min(1, p.innerDistortion + 0.1 * near + 0.05 * push)),
      outerDistortion: Math.max(p.outerDistortion, Math.min(1, p.outerDistortion + 0.12 * near + 0.08 * push)),
      offset: p.offset + 0.7 * y * near,
      angle: p.angle + 55 * x * near,
      outerGlow: Math.max(p.outerGlow, Math.min(1, p.outerGlow + 0.06 * near + 0.35 * push)),
    };
  },
};

/** The gem and its glow as plain CSS. */
function stillOf(p: GemSmokeSettings, theme: LiquidMaterial): string {
  const c = pickColors(p.colors, theme).slice(0, MOST), last = c.length - 1;
  const stops = c.map((_, i) => `${c[last - i]} ${Math.round((i / Math.max(1, last)) * 34)}%`);
  return `radial-gradient(circle at 50% 50%, ${stops.join(', ')}, transparent 62%), ${p.colorBack}`;
}

export interface LiquidGemSmokeProps extends EffectBaseProps, Partial<GemSmokeSettings> {
  /** Settings to start from. Any prop below replaces its own. */
  preset?: GemSmokePreset;
}
/** Smoke swirling in a glass shape, word, icon or image. */
export function LiquidGemSmoke({ preset = 'default', colors, colorBack, colorInner, innerDistortion, outerDistortion, outerGlow, innerGlow, offset, angle, size, speed = 1, ...rest }: LiquidGemSmokeProps) {
  const theme = resolveMaterial(useContext(LiquidTheme));
  const params = merge(GEM_SMOKE_PRESETS[preset], { colors, colorBack, colorInner, innerDistortion, outerDistortion, outerGlow, innerGlow, offset, angle, size });
  return <EffectView {...rest} speed={speed * pace(preset)} def={def} params={params} still={stillOf(params, theme)} />;
}
/** Infrared swirls so hard that it is meant to run at half pace. */
const pace = (preset: GemSmokePreset): number => (preset === 'infrared' ? 0.5 : 1);

const luma = (c: Rgb): number => c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
const smooth = (x: number, a: number, b: number): number => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const vivid = (c: Rgb): number => Math.max(...c) - Math.min(...c);
const blend = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as unknown as Rgb;
const solid = (c: string): Rgb => rgba(c).slice(0, 3) as unknown as Rgb;

export interface GemSmokeOptions extends Partial<Omit<GemSmokeSettings, 'colors'>> {
  preset?: GemSmokePreset;
  /** Smoke from thin to dense, 1 to 6 colours. */
  colors?: readonly string[];
  /** 1 is the normal pace, 0 holds still. */
  speed?: number;
}
/** Any liquid part filled with smoke: `<LiquidButton material={gemSmoke({ preset: 'opal' })}>`. */
export function gemSmoke({ preset = 'default', speed = 1, ...own }: GemSmokeOptions = {}): LiquidMaterial {
  const p = merge(GEM_SMOKE_PRESETS[preset], own), smoke = (p.colors as readonly string[]).slice(0, MOST).map(solid);
  // A part has no page of its own to show through, so a clear gem takes the backdrop's colour.
  const inner = blend(solid(p.colorBack), solid(p.colorInner), rgba(p.colorInner)[3]);
  const byLight = [inner, ...smoke].sort((a, b) => luma(a) - luma(b)), byColour = [...smoke].sort((a, b) => vivid(b) - vivid(a));
  const turn = (p.angle * Math.PI) / 180;
  return {
    ...LIQUID_MATERIALS.silver, speed: speed * pace(preset), dispersion: 0.1,
    light: blend(byLight[byLight.length - 1], [1, 1, 1], 0.35), dark: blend(byLight[0], byColour[0], 0.15),
    accent: [byColour[0], byColour[1] ?? byColour[0]], accentAmount: 0.6,
    look: {
      kind: 'smoke', colors: [inner, ...smoke],
      set: [p.innerDistortion, 0.01 + 0.99 * p.innerGlow, p.offset, Math.cos(turn), Math.sin(turn), 2.6 - 1.4 * p.size, 0.35 + 0.45 * p.outerGlow, smooth(luma(inner), 0.35, 0.8)],
    },
  };
}
