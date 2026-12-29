/**
 * The liquid wave engine: one view turns into another behind moving metal.
 *
 * A `WaveKind` is a few GLSL functions that say where the metal is, how it
 * bends the view and where the old view ends. Everything else is here: the
 * pictures of both views, the lens and blur, the metal's look, the rim it
 * leaves on the edges, and one WebGL2 context shared by every wave.
 */
import { checkProgram, startProgram } from '../../engine/shaders';
import { drawDom } from '../dom-snapshot';
import type { LiquidMaterial } from '../materials';
import { GLSL_LOOKS, lookOf, setLook, withLook } from '../effects/looks';
import { GLSL_CHROME, GLSL_NOISE, LIQUID_VERT } from '../shader';

/** An edge to cross from, the press that opened it, or a point in the view, CSS px. */
export type WaveFrom = 'top' | 'bottom' | 'left' | 'right' | 'press' | Point;

export interface WaveKind {
  name: string;
  /** Length of a full run, ms. */
  duration: number;
  /** Where it starts when nothing is asked for. */
  from: WaveFrom;
  /**
   * The canvas paints both views all over while the wave runs, so `seam` may
   * have any shape at all. Without it the live views show away from the front.
   */
  whole?: boolean;
  /**
   * How far the front has come, 0..1 of its whole way, at progress `k`. The
   * whole way ends once the front and everything behind it has left the view.
   */
  front: (k: number) => number;
  /**
   * Defines, in CSS px with y down:
   *
   * - `float seam(vec2 p)`: signed distance ahead of the line between the
   *   views; the old view shows where it is positive. It may waver at most
   *   1.5 × u_width from `ahead0(p)`: beyond that the browser cuts the page.
   * - `float metal(vec2 p)`: height of the metal, positive inside it. Its slope
   *   lights it, so keep it smooth and at a scale of px per px. It is asked for
   *   up to four times a pixel: return early, below -40 × u_unit, where there is none.
   * - `vec3 lens(vec2 p)`: xy = where to read the view instead, as an offset;
   *   z = blur radius.
   *
   * May use: every uniform declared in FRAG_HEAD, `ahead0(p)`, `outward(p)`,
   * `snoise(vec2)`, `smin(a, b, k)`, `hash2(vec2)`, `bell(x)`.
   */
  glsl: string;
}

const FRAG_HEAD = `#version 300 es
precision highp float;
uniform sampler2D u_old, u_new;
uniform vec2 u_size;    // the view, CSS px
uniform vec2 u_at;      // where the wave starts
uniform vec2 u_axis;    // direction of travel, or 0 for a ring around u_at
uniform float u_dpr;
uniform float u_time;   // seconds, always running: for shimmer and churn only
uniform float u_k;      // progress of the run, 0..1. Motion hangs on this, so it can be scrubbed and reversed
uniform float u_unit;   // 1 on a large view, less on a small one. Scale every length by it
uniform float u_width;  // half-width of the disturbed band, CSS px
uniform float u_front;  // distance of the front from the start, CSS px
uniform float u_reach;  // where the front ends
uniform float u_power;  // 0..1, fades the wave in at the start and out at the end
uniform float u_metal;  // half-thickness the metal should have, CSS px. 0 = none
uniform float u_lean;   // 0..1, the view gathering towards u_at before it breaks
uniform float u_rim, u_radius;
uniform float u_accent, u_dispersion, u_softness;
uniform bool u_turn, u_cover, u_whole;
uniform vec3 u_light, u_dark, u_accentA, u_accentB;
out vec4 fragColor;
${GLSL_NOISE}
${GLSL_CHROME}
${GLSL_LOOKS}
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.)/k; return min(a, b) - h*h*k*.25; }
vec2 hash2(vec2 p){ vec3 q = fract(vec3(p.xyx)*vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz)*q.zy); }
float bell(float x){ return exp(-x*x); }
bool ring(){ return dot(u_axis, u_axis) < .5; }
float ahead0(vec2 p){ return (ring() ? length(p - u_at) : dot(p - u_at, u_axis)) - u_front; }
vec2 outward(vec2 p){ vec2 d = p - u_at; return ring() ? d/max(length(d), .001) : u_axis; }
`;

const FRAG_MAIN = `
vec3 view(vec2 p, float lod, bool fresh){
  vec2 q = clamp(p/u_size, 0., 1.);
  return fresh ? textureLod(u_new, q, lod).rgb : textureLod(u_old, q, lod).rgb;
}
vec3 soft(vec2 p, float r, bool fresh){
  if (r < .4) return view(p, 0., fresh);
  float lod = max(0., log2(r*u_dpr/5.));
  vec3 c = view(p, lod, fresh);
  for (int i = 1; i < 16; i++) {
    float f = float(i), a = f*2.39996;
    c += view(p + vec2(cos(a), sin(a))*sqrt(f/16.)*r, lod, fresh);
  }
  return c/16.;
}
float inside(vec2 p){
  float r = min(u_radius, min(u_size.x, u_size.y)*.5);
  vec2 q = abs(p - u_size*.5) - u_size*.5 + r;
  return -(min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r);
}
// Metal the wave leaves on the edges of the view. It runs along them and thins out.
float g_run;
float rimMetal(vec2 p){
  float d = inside(p), run = g_run;
  float t = u_rim*run*(.8 + .45*snoise(p/(150.*u_unit) + vec2(u_time*.25, -u_time*.2)));
  return t - d;
}
float body(vec2 p){
  float m = u_metal > 0. ? metal(p) : -9.;
  float k = 10.*u_unit;
  // Away from the edges there is no rim to blend with.
  if (u_rim <= .05 || inside(p) > u_rim*1.25 + k + 3.) return m;
  return -smin(-m, -rimMetal(p), k);
}
void main(){
  vec2 p = vec2(gl_FragCoord.x/u_dpr, u_size.y - gl_FragCoord.y/u_dpr);
  float edge = inside(p);
  if (edge < -1.) { fragColor = vec4(0.); return; }
  float a0 = ahead0(p), s = seam(p);
  g_run = smoothstep(0., u_width*1.2, -s);
  bool fresh = u_turn && s < 0.;

  vec2 away = p - u_at;
  float far = length(away), near = exp(-far/(190.*max(u_unit, .6)));
  vec3 l = lens(p)*vec3(vec2(u_power), u_power);
  vec2 move = l.xy + away*u_lean*.17*near;
  float blur = l.z + 22.*u_unit*u_lean*near*near*smoothstep(40.*u_unit, 130.*u_unit, far);

  float shown = smoothstep(.2, 1.2, length(move) + blur);
  // Around the front the picture always shows: it hides the straight cut between the live views, and holds the colour.
  shown = max(shown, smoothstep(2.6*u_width, 1.9*u_width, abs(a0)));
  if (u_cover && s > 0.) shown = 1.;
  if (u_whole) shown = 1.;
  float h = u_power > .001 ? body(p) : -9.;
  if (shown <= 0. && h <= -4.) { fragColor = vec4(0.); return; }

  float a = smoothstep(0., 1.3, h)*smoothstep(0., .1, u_power);
  // Under solid metal nobody sees the view, nor a shadow on it.
  bool seen = shown > 0. && a < 1.;
  vec3 c = vec3(0.);
  if (seen) {
    c = soft(p + move, blur, fresh);
    float split = min(length(l.xy)*.1, 3.5*u_unit);
    if (split > .3) {
      vec2 dir = l.xy/max(length(l.xy), .001);
      float lod = max(0., log2(max(blur, 1.)*u_dpr/5.));
      c.r = mix(c.r, view(p + move + dir*split, lod, fresh).r, .8);
      c.b = mix(c.b, view(p + move - dir*split, lod, fresh).b, .8);
    }
    float wash = u_accent*.5*u_power*bell((a0/u_width + .9)/1.1);
    if (wash > .001) c = mix(c, mix(u_accentA, u_accentB, smoothstep(-.5, .5, snoise(p/(320.*u_unit) + u_time*.2))), wash);
  }
  // Metal floats a little above the view. Far from any there is no shadow to look for.
  float lift = u_power > .001 && seen && h > -40.*u_unit ? body(p - vec2(0., 5.*u_unit)) : -9.;
  c *= 1. - .3*u_power*smoothstep(-1.5*u_unit, 5.*u_unit, lift);
  vec4 o = vec4(c*shown, shown);

  // A little past the edge of the metal: fwidth below needs neighbours that come this way too, or the edge gets stray pixels.
  if (h > -4.) {
    float e = 1.;
    vec2 n = -vec2(body(p + vec2(e, 0.)) - h, body(p + vec2(0., e)) - h)/e;
    float len = length(n);
    n *= pow(1. + len*len*len*len, -.25)*(1. - smoothstep(0., max(u_metal, 3.)*.9, h)*.55);
    vec2 q = p/(150.*max(u_unit, .6));
    float noise = snoise(q*.9 + vec2(u_time*.3, -u_time*.4));
    float d = (q.x*.55 + q.y*.85 + n.y*.5 + n.x*.3 + noise*.2)*1.5 - u_time*.5;
    float split = u_dispersion*.13, b = .02 + u_softness*.1 + min(fwidth(d), .25);
    vec3 m = vec3(chrome(u_light.r, u_dark.r, fract(d + split), b), chrome(u_light.g, u_dark.g, fract(d), b), chrome(u_light.b, u_dark.b, fract(d - split*1.3), b));
    float lum = dot(m, vec3(.2126, .7152, .0722));
    vec3 ink = mix(u_accentA, u_accentB, smoothstep(-.35, .35, snoise(q*.6 + 7.3)));
    m = mix(m, ink*(.3 + .85*lum) + .3*lum*lum*lum, smoothstep(1. - 2.*u_accent - .45, 1. - 2.*u_accent + .45, snoise(q*.5 - u_time*.1)));
    m = clamp(m + u_light*max(0., -n.y)*.28, 0., 1.)*(1. - .38*max(0., n.y));
#ifdef LOOK
    m = look(Spot(p, q, p/u_size, h, 1. - smoothstep(0., max(u_metal, 3.)*.9, h), n, u_time*1.6, false));
#endif
    o = vec4(m*a, a) + o*(1. - a);
  }
  fragColor = o*clamp(edge*u_dpr + .5, 0., 1.); // in the screen's own pixels, or the outermost would let the page behind through
}`;

export type Point = { x: number; y: number };
type Uniform = (name: string) => WebGLUniformLocation | null;
interface Shared { canvas: OffscreenCanvas | HTMLCanvasElement; gl: WebGL2RenderingContext; programs: Map<string, { program: WebGLProgram; u: Uniform; checked: boolean }> }
let shared: Shared | null | undefined;

function getShared(): Shared | null {
  if (shared !== undefined) return shared;
  shared = null;
  if (typeof document === 'undefined') { shared = undefined; return null; }
  const canvas = typeof OffscreenCanvas === 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(2, 2);
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }) as WebGL2RenderingContext | null;
  if (!gl) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  // A lost context is not worth restoring for a passing effect: the next wave starts afresh.
  canvas.addEventListener('webglcontextlost', () => { shared = undefined; });
  shared = { canvas, gl, programs: new Map() };
  return shared;
}

function programFor(s: Shared, kind: WaveKind, look: number) {
  const known = s.programs.get(look + kind.glsl);
  if (known) return known;
  const { gl } = s;
  const program = startProgram(gl, LIQUID_VERT, withLook(FRAG_HEAD + kind.glsl + FRAG_MAIN, look));
  const at = new Map<string, WebGLUniformLocation | null>();
  const made = { program, checked: false, u: (name: string) => { if (!at.has(name)) at.set(name, gl.getUniformLocation(program, name)); return at.get(name) ?? null; } };
  s.programs.set(look + kind.glsl, made);
  return made;
}

/** Builds what a wave draws with ahead of time, so that the first one starts at once. */
export function prepareWave(kind: WaveKind, material: LiquidMaterial): void {
  const s = getShared();
  if (s) programFor(s, kind, lookOf(material));
}

export function backgroundOf(el: Element | null): string {
  for (let a = el; a; a = a.parentElement) {
    const c = getComputedStyle(a).backgroundColor;
    if (c && c !== 'transparent' && !/,\s*0\)$|\/\s*0\)$/.test(c)) return c;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes('dark') ? '#000' : '#fff';
}

export const clamp01 = (t: number): number => Math.max(0, Math.min(1, t));
export const ease = (t: number): number => t * t * (3 - 2 * t);

export interface WaveSetup {
  kind: WaveKind;
  width: number;
  height: number;
  at: Point;
  /** Direction of travel, or zero for a ring. */
  axis: Point;
  material: LiquidMaterial;
  /** Corner radius of the view, CSS px. */
  radius?: number;
  /** Multiplies the metal's thickness. 0 bends and blurs only. */
  metal?: number;
  /** Multiplies the metal left on the edges. */
  rim?: number;
}

/** One wave over one view, drawn into `canvas`. Free of timing: set `k` and `draw()`. */
export class WavePicture {
  k = 0;
  /** Two views, rather than a wave over one. */
  turn = true;
  /** Paint the old view over everything ahead of the front, where the page can't be cut. */
  cover = false;
  readonly unit: number;
  readonly band: number;
  private readonly started = performance.now();
  private readonly textures: [WebGLTexture | null, WebGLTexture | null];
  private readonly shots: Array<{ root: Element; late: boolean; take: () => void } | undefined> = [];
  private readonly dpr: number;
  private readonly ctx: CanvasRenderingContext2D | null;

  /** null where waves can't be drawn. */
  static create(canvas: HTMLCanvasElement, setup: WaveSetup): WavePicture | null {
    const s = getShared();
    if (!s) return null;
    try {
      const made = programFor(s, setup.kind, lookOf(setup.material));
      if (!made.checked) checkProgram(s.gl, made.program);
      made.checked = true;
    } catch (e) { console.warn('[liquid] wave unavailable', e); return null; }
    return new WavePicture(canvas, setup, s);
  }
  readonly canvas: HTMLCanvasElement;
  readonly setup: WaveSetup;
  private readonly s: Shared;

  private constructor(canvas: HTMLCanvasElement, setup: WaveSetup, s: Shared) {
    this.canvas = canvas;
    this.setup = setup;
    this.s = s;
    const { width: w, height: h } = setup;
    this.unit = Math.max(0.42, Math.min(1.15, Math.sqrt(w * h) / 900));
    this.band = 130 * this.unit;
    // Large views are drawn a little coarser; what shows is blurred anyway.
    this.dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, Math.sqrt(3.2e6 / (w * h))));
    canvas.width = Math.round(w * this.dpr);
    canvas.height = Math.round(h * this.dpr);
    this.ctx = canvas.getContext('2d');
    this.textures = [s.gl.createTexture(), s.gl.createTexture()];
  }
  get reach(): number {
    const { width: w, height: h, at, axis } = this.setup, spare = this.band * 3;
    if (axis.x || axis.y) return Math.max(...[[0, 0], [w, 0], [0, h], [w, h]].map(([x, y]) => (x - at.x) * axis.x + (y - at.y) * axis.y)) + spare;
    return Math.max(...[[0, 0], [w, 0], [0, h], [w, h]].map(([x, y]) => Math.hypot(x - at.x, y - at.y))) + spare;
  }
  /** Where the front is now, CSS px from the start. Starts far enough back that nothing shows. */
  get front(): number {
    const from = -this.band * 1.6;
    // The view leans in first; the front sets off after that.
    return from + clamp01(this.setup.kind.front(clamp01((this.k - 0.06) / 0.94))) * (this.reach - from);
  }
  /** CSS mask that hides what the front has passed, for the layer on top. */
  get cut(): string {
    const { at, axis } = this.setup, r = Math.max(0, this.front);
    if (!axis.x && !axis.y) return `radial-gradient(circle at ${at.x}px ${at.y}px,transparent ${r}px,#000 ${r}px)`;
    const to = axis.x ? (axis.x > 0 ? 'right' : 'left') : axis.y > 0 ? 'bottom' : 'top';
    // The gradient starts at the view's edge, the wave perhaps not.
    const lead = axis.x > 0 ? at.x : axis.x < 0 ? this.setup.width - at.x : axis.y > 0 ? at.y : this.setup.height - at.y;
    const y = Math.max(0, lead + this.front); // below 0 Safari draws a long fade
    return `linear-gradient(to ${to},transparent ${y}px,#000 ${y}px)`;
  }
  /** Take a picture of a view: 0 the old one, 1 the new one. */
  shoot(slot: 0 | 1, root: Element, skip?: (el: Element) => boolean, origin: { left: number; top: number } = root.getBoundingClientRect()): void {
    const { gl } = this.s, { width: w, height: h } = this.setup, c = document.createElement('canvas');
    c.width = this.canvas.width; c.height = this.canvas.height;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.scale(c.width / w, c.height / h);
    ctx.fillStyle = backgroundOf(root);
    ctx.fillRect(0, 0, w, h);
    const shot = { root, late: false, take: () => this.shoot(slot, root, skip, origin) };
    this.shots[slot] = shot;
    // One page in both pictures: it has turned, and the first can't be taken again.
    if (slot === 1 && this.shots[0]?.root === root) this.shots[0] = undefined;
    drawDom(ctx, root, {
      onStale: () => { shot.late = true; },
      origin, region: { left: origin.left, top: origin.top, right: origin.left + w, bottom: origin.top + h },
      skip: (el) => el.hasAttribute('data-liquid-skip') || !!skip?.(el),
    });
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.textures[slot]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  draw(): void {
    const { gl, canvas: buffer } = this.s, { canvas, ctx, setup, k } = this, m = setup.material;
    if (!ctx || gl.isContextLost()) return;
    // An icon is left out the first time it is drawn, and loads a moment later. The metal is not in view yet, so there is time to take the picture again.
    if (this.front < 0) for (const shot of this.shots) if (shot?.late) shot.take();
    const w = canvas.width, h = canvas.height;
    if (buffer.width < w) buffer.width = w;
    if (buffer.height < h) buffer.height = h;
    const { program, u } = programFor(this.s, setup.kind, lookOf(m));
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL method, not a React hook
    gl.useProgram(program);
    gl.viewport(0, 0, w, h);
    for (const i of [0, 1] as const) { gl.activeTexture(i ? gl.TEXTURE1 : gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.textures[i]); }
    gl.uniform1i(u('u_old'), 0);
    gl.uniform1i(u('u_new'), 1);
    gl.uniform2f(u('u_size'), setup.width, setup.height);
    gl.uniform2f(u('u_at'), setup.at.x, setup.at.y);
    gl.uniform2f(u('u_axis'), setup.axis.x, setup.axis.y);
    const power = ease(clamp01(k / 0.08)) * ease(clamp01((1 - k) / 0.14));
    // The rim comes as the front reaches the edges and is drawn back in before the end.
    const rim = 10 * this.unit * (setup.rim ?? 1) * ease(clamp01((k - 0.12) / 0.25)) * ease(clamp01((1 - k) / 0.45));
    for (const [name, v] of Object.entries({
      u_dpr: w / setup.width, u_time: (performance.now() - this.started) / 1000, u_k: k, u_unit: this.unit, u_width: this.band, u_front: this.front, u_reach: this.reach,
      u_power: power, u_metal: 24 * this.unit * (setup.metal ?? 1), u_lean: this.turn ? ease(clamp01(k / 0.09)) * ease(clamp01((0.34 - k) / 0.22)) : 0, u_rim: rim, u_radius: setup.radius ?? 0,
      u_accent: m.accent ? m.accentAmount ?? 0.6 : 0, u_dispersion: m.dispersion, u_softness: m.softness,
    })) gl.uniform1f(u(name), v);
    setLook(gl, u, m);
    gl.uniform1i(u('u_turn'), this.turn ? 1 : 0);
    gl.uniform1i(u('u_cover'), this.cover ? 1 : 0);
    gl.uniform1i(u('u_whole'), setup.kind.whole ? 1 : 0);
    gl.uniform3f(u('u_light'), ...m.light);
    gl.uniform3f(u('u_dark'), ...m.dark);
    gl.uniform3f(u('u_accentA'), ...(m.accent?.[0] ?? m.light));
    gl.uniform3f(u('u_accentB'), ...(m.accent?.[1] ?? m.light));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    ctx.globalCompositeOperation = 'copy';
    ctx.drawImage(buffer as CanvasImageSource, 0, buffer.height - h, w, h, 0, 0, w, h);
  }
  clear(): void { this.ctx?.clearRect(0, 0, this.canvas.width, this.canvas.height); }
  destroy(): void { this.clear(); for (const t of this.textures) this.s.gl.deleteTexture(t); }
}
