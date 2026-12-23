import { liquidMetalFragmentShader } from '@paper-design/shaders';
import { LIQUID_MATERIALS, type LiquidMaterial, type Rgb } from '../materials';
import { rgba, toHex } from './color';
import type { EffectDef, EffectShape } from './core';
import { EffectView, type EffectBaseProps } from './EffectView';
import { roundMask } from './poisson';

export interface MoltenSettings {
  /** Behind the metal: a hex colour, or `transparent`. */
  colorBack: string;
  /** Burnt into the metal: white leaves it steel, darker colours deepen the shadows. `theme` takes the first accent of the surrounding `LiquidTheme`. */
  colorTint: string;
  /** Bands across the shape, 1 to 10. */
  repetition: number;
  /** Blur between bands, 0 (hard) to 1. */
  softness: number;
  /** How far red slides off the bands: -1 to 1 for chrome, up to 4 either way for oil. */
  shiftRed: number;
  /** How far blue slides off the bands: -1 to 1 for chrome, up to 4 either way for oil. */
  shiftBlue: number;
  /** Ripples in the bands, 0 to 1. */
  distortion: number;
  /** How strongly the bands bend round the edge, 0 to 1. */
  contour: number;
  /** Direction the bands travel, 0 to 360 degrees. */
  angle: number;
}
interface MoltenPreset extends MoltenSettings { shape: EffectShape; scale: number }

export const MOLTEN_PRESETS = {
  default: { colorBack: '#aaaaac', colorTint: '#ffffff', repetition: 2, softness: 0.1, shiftRed: 0.3, shiftBlue: 0.3, distortion: 0.07, contour: 0.4, angle: 70, shape: 'diamond', scale: 0.6 },
  noir: { colorBack: '#000000', colorTint: '#606060', repetition: 1.5, softness: 0.45, shiftRed: 0, shiftBlue: 0, distortion: 0, contour: 0, angle: 90, shape: 'diamond', scale: 0.6 },
  backdrop: { colorBack: '#aaaaac', colorTint: '#ffffff', repetition: 1.5, softness: 0.05, shiftRed: 0.3, shiftBlue: 0.3, distortion: 0.1, contour: 0.4, angle: 90, shape: 'none', scale: 1 },
  stripes: { colorBack: '#000000', colorTint: '#2c5d72', repetition: 6, softness: 0.8, shiftRed: 1, shiftBlue: -1, distortion: 0.4, contour: 0.4, angle: 0, shape: 'circle', scale: 0.6 },
  oil: { colorBack: '#000000', colorTint: '#d9c8ff', repetition: 3, softness: 0.6, shiftRed: 3, shiftBlue: 3, distortion: 0.25, contour: 0.6, angle: 40, shape: 'drop', scale: 0.75 },
} as const satisfies Record<string, MoltenPreset>;
export type MoltenPresetName = keyof typeof MOLTEN_PRESETS;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const def: EffectDef<MoltenSettings> = {
  name: 'molten',
  fragment: liquidMetalFragmentShader,
  defaults: MOLTEN_PRESETS.default,
  scale: 0.7,
  shapes: { none: 0, circle: 1, daisy: 2, diamond: 3, metaballs: 4 },
  prepare: (mask) => roundMask(mask),
  // The shader reads the mask with gradients, so small sizes need the smaller copies.
  mipmap: true,
  uniforms: (p, theme) => ({
    u_colorBack: rgba(p.colorBack), u_colorTint: rgba(p.colorTint === 'theme' ? toHex(theme.accent?.[0] ?? [1, 1, 1]) : p.colorTint),
    u_repetition: p.repetition, u_softness: p.softness, u_shiftRed: p.shiftRed, u_shiftBlue: p.shiftBlue, u_distortion: p.distortion, u_contour: p.contour, u_angle: p.angle,
  }),
  touch: (p, { x, y, near, press }) => {
    // Colour splits further the way it already leans, so a fringe never flips.
    const split = (s: number) => s + near * 0.45 * (s < 0 ? -1 : 1);
    return {
      ...p,
      angle: p.angle + near * (x * 26 - y * 18),
      distortion: clamp(p.distortion + near * 0.09 + press * 0.12, 0, 1.2),
      shiftRed: split(p.shiftRed), shiftBlue: split(p.shiftBlue),
      // Only a press packs the bands: every change here slides all of them.
      repetition: p.repetition * (1 + 0.14 * press),
    };
  },
};

/** Chrome drawn with plain gradients, for browsers without WebGL2. */
function stillFor({ angle, colorTint }: MoltenSettings): string {
  const tint = colorTint === 'theme' ? [1, 1, 1] : rgba(colorTint), hi = '#fafaff';
  const at = (k: number) => toHex(tint.slice(0, 3).map((v) => v * k) as unknown as Rgb), lo = at(0.11);
  return `linear-gradient(${angle - 25}deg, ${hi} 0 9%, ${lo} 11% 14%, ${hi} 16% 19%, ${lo} 21%, ${hi} 24%, ${at(0.72)} 48%, ${lo} 74%, ${hi} 76% 84%, ${lo} 86% 89%, ${hi} 91%)`;
}

export interface LiquidMoltenProps extends EffectBaseProps, Partial<MoltenSettings> {
  /** Settings to start from. Everything else goes on top. */
  preset?: MoltenPresetName;
  /** Short for `colorTint="theme"`. */
  colors?: 'theme';
}

/** Liquid chrome filling a shape, an image, a path or words. */
export function LiquidMolten({ preset = 'default', colors, colorBack, colorTint, repetition, softness, shiftRed, shiftBlue, distortion, contour, angle, shape, scale, ...rest }: LiquidMoltenProps) {
  const base: MoltenPreset = MOLTEN_PRESETS[preset];
  const params: MoltenSettings = {
    colorBack: colorBack ?? base.colorBack, colorTint: colorTint ?? (colors === 'theme' ? 'theme' : base.colorTint),
    repetition: repetition ?? base.repetition, softness: softness ?? base.softness, shiftRed: shiftRed ?? base.shiftRed, shiftBlue: shiftBlue ?? base.shiftBlue,
    distortion: distortion ?? base.distortion, contour: contour ?? base.contour, angle: angle ?? base.angle,
  };
  // A preset's size suits its own shape. Anything else gets the usual one.
  const own = !rest.image && !rest.path && !rest.text && (shape === undefined || shape === base.shape);
  return <EffectView {...rest} def={def} params={params} still={stillFor(params)} shape={shape ?? base.shape} scale={scale ?? (own ? base.scale : def.scale)} />;
}

export interface MoltenOptions extends Partial<MoltenSettings> {
  /** Settings to start from. */
  preset?: MoltenPresetName;
  /** 1 is the normal pace, 0 holds still. */
  speed?: number;
}

/** The same metal for any liquid part: `<LiquidTheme.Provider value={molten({ preset: 'oil' })}>`. */
export function molten({ preset = 'default', speed = 1, ...over }: MoltenOptions = {}): LiquidMaterial {
  const p: MoltenSettings = { ...MOLTEN_PRESETS[preset], ...over };
  const [r, g, b, a] = p.colorTint === 'theme' ? [1, 1, 1, 1] : rgba(p.colorTint);
  const tint = [r, g, b].map((v) => 1 + (v - 1) * a) as unknown as Rgb;
  const white = (t: number) => tint.map((v) => v + (1 - v) * t) as unknown as Rgb;
  const coloured = Math.max(...tint) - Math.min(...tint) > 0.08;
  // The original measures its angle from 70 degrees off the diagonal. This is the same direction as a vector.
  const turn = ((115 - p.angle) * Math.PI) / 180;
  return {
    ...LIQUID_MATERIALS.silver, speed,
    light: white(0.85), dark: tint.map((v) => 0.03 + 0.09 * v) as unknown as Rgb,
    dispersion: Math.min(1, (Math.abs(p.shiftRed) + Math.abs(p.shiftBlue)) / 2), softness: p.softness, distortion: p.distortion,
    ...(coloured && { accent: [tint, white(0.4)] as const, accentAmount: 0.5 }),
    look: { kind: 'molten', colors: [tint], set: [p.repetition, p.softness, p.shiftRed, p.shiftBlue, p.distortion, p.contour, Math.cos(turn), -Math.sin(turn)] },
  };
}
