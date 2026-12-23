/**
 * Looks: the three effects as a skin for any liquid part, wave or flood. The
 * part brings its own shape, movement and light; a look only colours it.
 */
import type { LiquidMaterial, Rgb } from '../materials';
import { HEATMAP_LOOK } from './heatmap.look';
import { MOLTEN_LOOK } from './molten.look';
import { SMOKE_LOOK } from './smoke.look';

export interface LiquidLook {
  kind: 'heatmap' | 'smoke' | 'molten';
  /** Up to 8 colours. What each stands for is up to the look. */
  colors: readonly Rgb[];
  /** Up to 8 numbers the look's shader reads as `u_set[i]`. */
  set: readonly number[];
  /** 0..1 towards white, so dark text stays readable on it. */
  pale?: number;
}
const KINDS = { heatmap: 1, smoke: 2, molten: 3 } as const;

/** Which version of a shader a material needs: 0 for metal, else its look. */
export const lookOf = (m: LiquidMaterial): number => (m.look ? KINDS[m.look.kind] : 0);
/** A shader with one look compiled in, or none, so plain metal never waits for looks nobody wears. */
export const withLook = (source: string, look: number): string => (look ? source.replace('#version 300 es', `#version 300 es\n#define LOOK ${look}`) : source);

/** Needs `snoise` before it. Call `look(...)` only inside `#ifdef LOOK`. */
export const GLSL_LOOKS = `#ifdef LOOK
uniform int u_inks;
uniform vec3 u_ink[8];
uniform float u_set[8];
uniform float u_pale;
struct Spot {
  vec2 p;       // CSS px in the canvas
  vec2 q;       // p in units of the part's own pattern size: use it for anything that should fit the part
  vec2 uv;      // 0..1 across the canvas, y down
  float depth;  // CSS px in from the edge of the metal
  float edge;   // 1 at the edge, easing to 0 on the flat
  vec2 n;       // slope of the surface, y down: n.y < 0 faces the light above
  float t;      // seconds
  bool thin;    // a rim of a few px: no room for depth, so vary it along p instead
};
// The palette as one smooth ramp, 0..1.
vec3 ramp(float x){
  x = clamp(x, 0., 1.)*float(u_inks - 1);
  vec3 c = u_ink[0];
  for (int i = 1; i < 8; i++) { if (i >= u_inks) break; c = mix(c, u_ink[i], smoothstep(0., 1., clamp(x - float(i - 1), 0., 1.))); }
  return c;
}
#if LOOK == 1
${HEATMAP_LOOK}
#define LOOK_FN lookHeatmap
#elif LOOK == 2
${SMOKE_LOOK}
#define LOOK_FN lookSmoke
#else
${MOLTEN_LOOK}
#define LOOK_FN lookMolten
#endif
vec3 look(Spot s){
  return mix(clamp(LOOK_FN(s), 0., 1.), vec3(1.), u_pale);
}
#endif
`;

export function setLook(gl: WebGL2RenderingContext, u: (name: string) => WebGLUniformLocation | null, m: LiquidMaterial): void {
  const l = m.look;
  if (!l) return;
  const inks = new Float32Array(24), set = new Float32Array(8);
  l.colors.slice(0, 8).forEach((c, i) => { inks.set(c, i * 3); });
  set.set(l.set.slice(0, 8));
  gl.uniform1i(u('u_inks'), Math.max(1, Math.min(8, l.colors.length)));
  gl.uniform3fv(u('u_ink'), inks);
  gl.uniform1fv(u('u_set'), set);
  gl.uniform1f(u('u_pale'), l.pale ?? 0);
}
