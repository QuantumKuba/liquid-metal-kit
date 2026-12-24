/**
 * Runs Paper Shaders' full-size effects. One WebGL2 context serves every
 * effect on the page, and each one is copied to its own canvas. Nothing runs
 * while an effect is out of view, at speed 0, or under reduced motion.
 */
import { compileShader, linkProgram, VERT_SHADER_SRC } from '../../engine/shaders';
import type { LiquidMaterial } from '../materials';
import { Spring } from '../spring';
import { prefersReducedMotion } from '../surface';

export type Uniforms = Record<string, number | boolean | readonly number[] | ReadonlyArray<readonly number[]>>;
/** Where the pointer is over the effect: -0.5..0.5 from the middle, y down. `near` eases to 1 while it is there, `press` while it is held. */
export interface EffectTouch { x: number; y: number; near: number; press: number }

export interface EffectDef<P extends object> {
  name: string;
  /** Fragment shader for Paper Shaders' vertex shader. */
  fragment: string;
  defaults: P;
  /** What the shape covers of the canvas at rest, 1 = all of it. */
  scale: number;
  /** Shapes the shader draws by itself, by its own number. Others are painted into a mask. */
  shapes: Partial<Record<EffectShape, number>>;
  /** Turns a painted mask (black on clear) into the texture the shader wants. */
  prepare: (mask: HTMLCanvasElement) => HTMLCanvasElement | ImageData;
  uniforms: (params: P, theme: LiquidMaterial) => Uniforms;
  /** Bends the settings while a pointer is over it. */
  touch?: (params: P, touch: EffectTouch) => P;
  mipmap?: boolean;
  /** Seconds into the loop where it begins, and where it rests with reduced motion. */
  start?: number;
}
export type EffectShape = 'none' | 'circle' | 'daisy' | 'diamond' | 'metaballs' | 'drop' | 'ring';
export type EffectFit = 'contain' | 'cover';
export interface EffectPlace { fit: EffectFit; scale: number; rotation: number; offsetX: number; offsetY: number }

interface Program { program: WebGLProgram; at: Map<string, WebGLUniformLocation | null>; kinds: Map<string, number> }
interface Shared { gl: WebGL2RenderingContext; canvas: HTMLCanvasElement | OffscreenCanvas; programs: Map<string, Program> }
let shared: Shared | null | undefined;
let empty: WebGLTexture | null = null;

function getShared(): Shared | null {
  if (typeof document === 'undefined') return null;
  if (shared !== undefined) return shared;
  shared = null;
  const canvas = typeof OffscreenCanvas === 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(2, 2);
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }) as WebGL2RenderingContext | null;
  if (!gl) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  empty = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, empty);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  canvas.addEventListener('webglcontextlost', () => {
    // Start again with a fresh context: everything in the old one is gone.
    shared = undefined;
    for (const e of live) e.forget();
  });
  shared = { gl, canvas, programs: new Map() };
  return shared;
}
export const effectsSupported = (): boolean => getShared() !== null;

function programFor(s: Shared, fragment: string): Program {
  const known = s.programs.get(fragment);
  if (known) return known;
  const { gl } = s;
  const program = linkProgram(gl, compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER_SRC), compileShader(gl, gl.FRAGMENT_SHADER, fragment));
  const at: Program['at'] = new Map(), kinds: Program['kinds'] = new Map();
  for (let i = 0, n = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number; i < n; i++) {
    const info = gl.getActiveUniform(program, i);
    if (!info) continue;
    const name = info.name.replace(/\[0\]$/, '');
    at.set(name, gl.getUniformLocation(program, info.name));
    kinds.set(name, info.type);
  }
  const made = { program, at, kinds };
  s.programs.set(fragment, made);
  return made;
}

const live = new Set<EffectSurface<never>>();
let raf = 0, last = 0;
/** Share of full resolution. Slow frames bring it down, so a weak graphics card stays smooth. */
let detail = 1, slow = 0;
function tick(now: number): void {
  raf = 0;
  const gap = last ? now - last : 16, dt = Math.min(0.05, gap / 1000);
  // Half a dozen slow frames in a row is a trend; a pause of a second is a hidden tab or a stall elsewhere.
  if (gap < 1000) slow = gap > 34 ? slow + 1 : Math.max(0, slow - 2);
  if (slow > 6 && detail > 0.3) { detail *= 0.7; slow = 0; }
  last = now;
  let busy = false;
  for (const e of live) if (e.advance(dt)) busy = true;
  if (busy && !document.hidden) raf ||= requestAnimationFrame(tick); else last = 0;
}
function start(): void { raf ||= requestAnimationFrame(tick); }
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (!document.hidden && live.size) start(); });

/** Always drawn at twice the size where it can be: the shaders' own shapes have ragged edges at 1x. Above this many pixels an effect is drawn coarser. They are soft, so it hardly shows. */
const MAX_PIXELS = 1.4e6;

export class EffectSurface<P extends object> {
  params: P;
  place: EffectPlace;
  theme: LiquidMaterial;
  speed = 1;
  /** Number of the built-in shape, or -1 for the texture. */
  shape = 0;
  time = 0;
  readonly reach = { x: new Spring(0, 90, 14), y: new Spring(0, 90, 14), near: new Spring(0, 60, 13), press: new Spring(0, 190, 14) };
  private width = 0;
  private height = 0;
  private texture: WebGLTexture | null = null;
  private source: HTMLCanvasElement | ImageData | null = null;
  private visible = true;
  private dirty = true;
  private readonly flow = new Spring(1, 14, 7.5);
  private readonly ctx: CanvasRenderingContext2D | null;
  private readonly io: IntersectionObserver | null;

  readonly canvas: HTMLCanvasElement;
  readonly def: EffectDef<P>;

  constructor(canvas: HTMLCanvasElement, def: EffectDef<P>, theme: LiquidMaterial) {
    this.canvas = canvas;
    this.def = def;
    this.params = def.defaults;
    this.theme = theme;
    this.time = def.start ?? 0;
    this.place = { fit: 'contain', scale: def.scale, rotation: 0, offsetX: 0, offsetY: 0 };
    this.ctx = canvas.getContext('2d');
    this.io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((es) => {
      this.visible = es[es.length - 1].isIntersecting;
      if (this.visible) this.wake();
    }, { rootMargin: '48px' });
    this.io?.observe(canvas);
    live.add(this as unknown as EffectSurface<never>);
  }
  resize(w: number, h: number): void { this.width = w; this.height = h; this.wake(); }
  setMask(m: HTMLCanvasElement | ImageData | null): void { this.source = m; this.drop(); this.wake(); }
  setFlowing(on: boolean): void { this.flow.target = on ? 1 : 0; this.wake(); }
  wake(): void { this.dirty = true; start(); }
  /** The context was lost. */
  forget(): void { this.texture = null; this.wake(); }
  private drop(): void { if (this.texture) shared?.gl.deleteTexture(this.texture); this.texture = null; }
  destroy(): void { live.delete(this as unknown as EffectSurface<never>); this.io?.disconnect(); this.drop(); }

  advance(dt: number): boolean {
    if (!this.visible || this.width < 1) return false;
    const still = prefersReducedMotion(), r = this.reach, springs = [this.flow, r.x, r.y, r.near, r.press];
    let easing = false;
    for (const s of springs) if (still) s.snap(s.target); else if (s.step(dt, 0.002)) easing = true;
    const rate = still ? 0 : Math.max(0, this.flow.value) * this.speed;
    if (!easing && rate === 0 && !this.dirty) return false;
    this.dirty = false;
    this.time += dt * rate;
    this.draw();
    return !still && (easing || rate !== 0);
  }

  private draw(): void {
    const s = getShared(), { ctx, canvas, def, place } = this;
    if (!s || !ctx || s.gl.isContextLost()) return;
    const { gl } = s, dpr = detail * Math.min(2, Math.sqrt(MAX_PIXELS / (this.width * this.height)));
    const w = Math.max(1, Math.round(this.width * dpr)), h = Math.max(1, Math.round(this.height * dpr));
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    if (s.canvas.width < w) s.canvas.width = w;
    if (s.canvas.height < h) s.canvas.height = h;
    const { program, at, kinds } = programFor(s, def.fragment);
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL method, not a React hook
    gl.useProgram(program);
    gl.viewport(0, 0, w, h);
    gl.activeTexture(gl.TEXTURE0);
    if (this.source && !this.texture) {
      this.texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      // Channels are data, not colour: they must not be multiplied by alpha.
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.source);
      if (def.mipmap) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, def.mipmap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    gl.bindTexture(gl.TEXTURE_2D, this.texture ?? empty);
    const r = this.reach, touch: EffectTouch = { x: r.x.value, y: r.y.value, near: Math.max(0, r.near.value), press: r.press.value };
    const params = def.touch && touch.near + Math.abs(touch.press) > 0.001 ? def.touch(this.params, touch) : this.params;
    const image = this.shape < 0;
    const all: Uniforms = {
      u_resolution: [w, h], u_pixelRatio: dpr, u_time: this.time, u_image: 0, u_isImage: image, u_shape: Math.max(0, this.shape),
      u_imageAspectRatio: this.source ? this.source.width / this.source.height : 1,
      u_fit: place.fit === 'cover' ? 2 : 1, u_scale: place.scale, u_rotation: place.rotation, u_offsetX: place.offsetX, u_offsetY: place.offsetY,
      u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0,
      ...def.uniforms(params, this.theme),
    };
    for (const [name, v] of Object.entries(all)) {
      const loc = at.get(name);
      if (!loc) continue;
      const list = Array.isArray(v) ? (v as readonly (number | readonly number[])[]).flat() as number[] : null;
      switch (kinds.get(name)) {
        case gl.FLOAT: gl.uniform1f(loc, Number(v)); break;
        case gl.FLOAT_VEC2: gl.uniform2fv(loc, list ?? []); break;
        case gl.FLOAT_VEC3: gl.uniform3fv(loc, list ?? []); break;
        case gl.FLOAT_VEC4: gl.uniform4fv(loc, list ?? []); break;
        default: gl.uniform1i(loc, Number(v));
      }
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    ctx.globalCompositeOperation = 'copy';
    ctx.drawImage(s.canvas as CanvasImageSource, 0, s.canvas.height - h, w, h, 0, 0, w, h);
  }
}
