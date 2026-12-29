/**
 * Liquid surfaces: canvases drawn by one shared WebGL2 context, each with its
 * own shape, material and physics. Separate from the MetalFx ring renderer,
 * whose single shared frame allows only one preset per page.
 *
 * The loop runs only while something moves. A surface that has settled costs
 * nothing until it is woken.
 */
import { compileShader, linkProgram } from '../engine/shaders';
import { lookOf, setLook, withLook } from './effects/looks';
import { LIQUID_FRAG, LIQUID_VERT, MAX_BODIES, MAX_CELLS, MAX_STROKES } from './shader';
import { LIQUID_MATERIALS, type LiquidMaterial } from './materials';
import { Spring } from './spring';

/** Rounded box in CSS px: centre and full size. A circle has w = h = 2 × radius. */
export interface LiquidBody { x: number; y: number; w: number; h: number; radius: number }

export interface LiquidShape {
  bodies: LiquidBody[];
  /** Distance at which bodies start to flow together, CSS px. */
  merge: number;
  /** Ring thickness, CSS px. 0 draws solid metal. */
  outline: number;
  /** Colour inside an outline, RGBA 0..1. */
  fill: readonly [number, number, number, number];
  /** Angles in radians, clockwise from the top. Centred on the canvas unless `x` and `y` are given. */
  arc: { radius: number; thickness: number; start: number; sweep: number; x?: number; y?: number } | null;
  /** Round-ended lines that merge with the bodies. With `taper`, the radius at the far end: a spike or a neck. */
  strokes: Array<{ x1: number; y1: number; x2: number; y2: number; radius: number; taper?: number }>;
  /** A metal rim drawn beside the bodies without merging. Centre and full size. */
  frame: { x: number; y: number; w: number; h: number; radius: number; thickness: number } | null;
  /** Distance at which bodies flow into the frame, CSS px. */
  frameMerge: number;
  /** Ring-shaped wave thickening the frame as it passes. */
  wave: { x: number; y: number; distance: number; height: number } | null;
  /** Standing swell of the frame around `x`. */
  swell: { x: number; height: number; spread: number } | null;
  dent: { x: number; y: number; dx: number; dy: number; size: number } | null;
  /** Width of the rounded shoulder, CSS px. */
  bevel: number;
  /** Size of the reflection pattern, CSS px. */
  pattern: number;
  /** Signed distances in CSS px covering the canvas, for logos and glyphs. */
  sdf: LiquidField | null;
  /** A second shape that takes the place of `sdf` from the top down, as `pour` goes from 0 to 1. A swell of metal runs at the front. */
  sdfTo: LiquidField | null;
  pour: number;
  /** Another way from `sdf` to `sdfTo`: cell by cell, each in its own time. Left out, it is poured. */
  change: { kind: 'bead' | 'whirl' | 'melt' | 'burst'; y: number; height: number; cells: Array<{ x: number; w: number; t: number }> } | null;
}
const CHANGES = ['pour', 'bead', 'whirl', 'melt', 'burst'];
/** Signed distances in CSS px, negative inside, in rows from the top left. Keep the same `data` for the same shape: it is sent to the graphics card once. */
export interface LiquidField { data: Float32Array; width: number; height: number }

/** Advances physics and updates `surface.shape`. Returns true while moving. */
export type LiquidStep = (dt: number, surface: LiquidSurface) => boolean;

export interface LiquidConfig {
  /** How many surfaces may flow at once. Later ones hold still; springs always run. */
  maxFlowing: number;
  /** Highest device pixel ratio to render at. */
  maxDpr: number;
}
/** Height of the front of a pour, as a share of the canvas. */
const POUR_BAND = 0.17;
const config: LiquidConfig = { maxFlowing: Number.POSITIVE_INFINITY, maxDpr: 3 };
export function setLiquidConfig(patch: Partial<LiquidConfig>): void {
  Object.assign(config, patch);
  for (const s of surfaces) s.wake();
}

interface GL {
  canvas: HTMLCanvasElement | OffscreenCanvas;
  gl: WebGL2RenderingContext;
  /** Switches to the program for a look and returns its uniforms. */
  use: (look: number) => (name: string) => WebGLUniformLocation | null;
  lost: boolean;
}

const surfaces = new Set<LiquidSurface>();
let shared: GL | null = null;
let failed = false;
let raf = 0;
let last = 0;

function setup(gl: WebGL2RenderingContext, look: number): GL['use'] {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const made = new Map<number, { program: WebGLProgram; u: (name: string) => WebGLUniformLocation | null }>();
  const use = (look: number) => {
    let known = made.get(look);
    if (!known) {
      const program = linkProgram(gl, compileShader(gl, gl.VERTEX_SHADER, LIQUID_VERT), compileShader(gl, gl.FRAGMENT_SHADER, withLook(LIQUID_FRAG, look)));
      const cache = new Map<string, WebGLUniformLocation | null>();
      known = { program, u: (name) => {
        if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
        return cache.get(name) ?? null;
      } };
      made.set(look, known);
    }
    // biome-ignore lint/correctness/useHookAtTopLevel: WebGL method, not a React hook
    gl.useProgram(known.program);
    return known.u;
  };
  use(look);
  return use;
}

function acquire(look = 0): GL | null {
  if (shared || failed) return shared;
  try {
    const canvas = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(64, 64) : document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }) as WebGL2RenderingContext | null;
    if (!gl) throw new Error('WebGL2 unavailable');
    const g: GL = { canvas, gl, use: setup(gl, look), lost: false };
    canvas.addEventListener('webglcontextlost', (e: Event) => { e.preventDefault(); g.lost = true; });
    canvas.addEventListener('webglcontextrestored', () => {
      g.use = setup(gl, look);
      g.lost = false;
      for (const s of surfaces) { s.fields = []; s.wake(); }
    });
    shared = g;
  } catch {
    failed = true;
  }
  return shared;
}

/** Whether liquid surfaces can render here. Components fall back to CSS metal when not. The first call builds the shader for `material`. */
export function isLiquidSupported(material?: LiquidMaterial): boolean {
  return typeof document !== 'undefined' && acquire(material && lookOf(material)) !== null;
}

const reducedQuery = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
export const prefersReducedMotion = (): boolean => reducedQuery?.matches ?? false;
reducedQuery?.addEventListener?.('change', () => { for (const s of surfaces) s.wake(); });
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (!document.hidden) for (const s of surfaces) s.wake(); });
}

/** When flow slots are limited, one freeing up lets a held surface take it. */
function wakeHeld(): void {
  if (Number.isFinite(config.maxFlowing)) for (const s of surfaces) s.wake();
}

export class LiquidSurface {
  readonly shape: LiquidShape = {
    bodies: [], merge: 0, outline: 0, fill: [0, 0, 0, 0], arc: null, strokes: [], frame: null, frameMerge: 0, wave: null, swell: null, dent: null, bevel: 6, pattern: 60, sdf: null, sdfTo: null, pour: 0, change: null,
  };
  material: LiquidMaterial = LIQUID_MATERIALS.silver;
  width = 0;
  height = 0;
  visible = true;
  /** Lowers this surface's resolution below the shared cap, for very large ones. */
  maxDpr = Number.POSITIVE_INFINITY;
  /** @internal Shapes already on the graphics card: the one shown and the one coming. */
  fields: Array<{ data: Float32Array; texture: WebGLTexture | null }> = [];
  private readonly ctx: CanvasRenderingContext2D | null;
  /** Ambient flow eases between 0 and 1, so metal comes to rest instead of freezing. */
  private readonly flow = new Spring(1, 14, 7.5);
  /** Each surface starts elsewhere in the pattern, so neighbours never match. */
  private time = 20 + surfaces.size * 3.7;
  private awake = true;
  private readonly io: IntersectionObserver | null;
  private observed = false;

  readonly canvas: HTMLCanvasElement;
  private readonly step: LiquidStep;

  constructor(canvas: HTMLCanvasElement, step: LiquidStep, flowing = true) {
    this.canvas = canvas;
    this.step = step;
    this.ctx = canvas.getContext('2d');
    this.flow.snap(flowing ? 1 : 0);
    this.locate();
    this.io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((es) => {
      this.observed = true;
      this.visible = es[es.length - 1].isIntersecting;
      this.wake();
      wakeHeld();
    }, { rootMargin: '48px' });
    this.io?.observe(canvas);
    surfaces.add(this);
  }

  /** @internal Whether it is in view, until the observer answers. Without it a page full of parts draws all of them once. */
  locate(): void {
    if (this.observed) return;
    const at = this.canvas.getBoundingClientRect();
    this.visible = at.top < window.innerHeight + 48 && at.bottom > -48;
  }
  /** Canvas size in CSS px. */
  resize(width: number, height: number): void {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.wake();
  }
  /** Start the metal flowing, or let it slow to rest. */
  setFlowing(on: boolean): void {
    this.flow.target = on ? 1 : 0;
    this.wake();
    wakeHeld();
  }
  /** Run again until everything is at rest. Call after changing shape or targets. */
  wake(): void {
    this.awake = true;
    if (raf === 0 && surfaces.size > 0) { last = 0; raf = requestAnimationFrame(tick); }
  }
  destroy(): void {
    surfaces.delete(this);
    this.io?.disconnect();
    for (const f of this.fields) shared?.gl.deleteTexture(f.texture);
    this.fields = [];
    wakeHeld();
    if (surfaces.size === 0 && raf !== 0) { cancelAnimationFrame(raf); raf = 0; }
  }

  /** @internal */
  advance(dt: number, mayFlow: boolean): boolean {
    if (!this.awake || !this.visible || this.width === 0) return false;
    const still = prefersReducedMotion();
    const easing = this.flow.step(dt, 0.002);
    if (still) this.flow.snap(this.flow.target);
    const rate = still || !mayFlow ? 0 : Math.max(0, this.flow.value) * this.material.speed;
    this.time += dt * rate;
    // Reduced motion: run the physics to its end in one go and show the result.
    let moving = this.step(dt, this);
    if (still) for (let i = 0; moving && i < 600; i++) moving = this.step(1 / 60, this);
    this.draw();
    this.awake = !still && (moving || easing || rate > 0);
    return this.awake;
  }
  get wantsFlow(): boolean { return this.visible && this.awake && this.flow.target > 0 && this.material.speed > 0; }

  /** Puts a shape on a texture unit, sending it to the graphics card only if it is not there yet. */
  private bind(gl: WebGL2RenderingContext, unit: number, field: LiquidField, keep?: Float32Array): void {
    gl.activeTexture(gl.TEXTURE0 + unit);
    let slot = this.fields.find((f) => f.data === field.data);
    if (!slot) {
      // Room for two: a new shape takes the place of the one that is no longer drawn.
      slot = this.fields.length < 2 ? this.fields[this.fields.push({ data: field.data, texture: null }) - 1] : this.fields.find((f) => f.data !== keep) ?? this.fields[0];
      slot.data = field.data;
      slot.texture ??= gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, slot.texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, field.width, field.height, 0, gl.RED, gl.FLOAT, field.data);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
        gl.texParameteri(gl.TEXTURE_2D, k, v);
    } else gl.bindTexture(gl.TEXTURE_2D, slot.texture);
    gl.activeTexture(gl.TEXTURE0);
  }

  private draw(): void {
    const g = shared;
    const ctx = this.ctx;
    if (!g || g.lost || !ctx) return;
    const { gl } = g, u = g.use(lookOf(this.material));
    const dpr = Math.min(config.maxDpr, this.maxDpr, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(this.width * dpr)), h = Math.max(1, Math.round(this.height * dpr));
    if (g.canvas.width < w) g.canvas.width = w;
    if (g.canvas.height < h) g.canvas.height = h;
    const s = this.shape, m = this.material;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(u('u_size'), this.width, this.height);
    gl.uniform1f(u('u_dpr'), dpr);
    gl.uniform1f(u('u_time'), this.time);
    const n = Math.min(MAX_BODIES, s.bodies.length);
    const boxes = new Float32Array(MAX_BODIES * 4), radii = new Float32Array(MAX_BODIES);
    for (let i = 0; i < n; i++) {
      const b = s.bodies[i];
      boxes.set([b.x, b.y, Math.max(0, b.w / 2), Math.max(0, b.h / 2)], i * 4);
      radii[i] = b.radius;
    }
    gl.uniform1i(u('u_count'), n);
    gl.uniform4fv(u('u_box'), boxes);
    gl.uniform1fv(u('u_radius'), radii);
    gl.uniform1f(u('u_merge'), s.merge);
    gl.uniform1f(u('u_outline'), s.outline);
    const [fr, fg, fb, fa] = s.fill;
    gl.uniform4f(u('u_fill'), fr * fa, fg * fa, fb * fa, fa);
    gl.uniform4f(u('u_arc'), s.arc?.radius ?? 0, s.arc?.thickness ?? 0, s.arc?.start ?? 0, s.arc?.sweep ?? 0);
    gl.uniform2f(u('u_arcAt'), s.arc?.x ?? this.width / 2, s.arc?.y ?? this.height / 2);
    const lines = Math.min(MAX_STROKES, s.strokes.length);
    const ends = new Float32Array(MAX_STROKES * 4), widths = new Float32Array(MAX_STROKES * 2);
    for (let i = 0; i < lines; i++) {
      const l = s.strokes[i];
      ends.set([l.x1, l.y1, l.x2, l.y2], i * 4);
      widths.set([l.radius, l.taper ?? l.radius], i * 2);
    }
    gl.uniform1i(u('u_strokes'), lines);
    gl.uniform4fv(u('u_stroke'), ends);
    gl.uniform2fv(u('u_strokeR'), widths);
    const f = s.frame;
    gl.uniform4f(u('u_frame'), f?.x ?? 0, f?.y ?? 0, (f?.w ?? 0) / 2, (f?.h ?? 0) / 2);
    gl.uniform2f(u('u_frameRT'), f?.radius ?? 0, f?.thickness ?? 0);
    gl.uniform4f(u('u_wave'), s.wave?.x ?? 0, s.wave?.y ?? 0, s.wave?.distance ?? 0, s.wave?.height ?? 0);
    gl.uniform3f(u('u_swell'), s.swell?.x ?? 0, s.swell?.height ?? 0, s.swell?.spread ?? 1);
    gl.uniform4f(u('u_dent'), s.dent?.x ?? 0, s.dent?.y ?? 0, s.dent?.dx ?? 0, s.dent?.dy ?? 0);
    gl.uniform1f(u('u_dentSize'), s.dent?.size ?? 0);
    gl.uniform1f(u('u_bevel'), Math.max(0.5, s.bevel));
    gl.uniform1f(u('u_pattern'), Math.max(1, s.pattern));
    gl.uniform3fv(u('u_light'), m.light as unknown as Float32List);
    gl.uniform3fv(u('u_dark'), m.dark as unknown as Float32List);
    gl.uniform3fv(u('u_accentA'), (m.accent?.[0] ?? m.light) as unknown as Float32List);
    gl.uniform3fv(u('u_accentB'), (m.accent?.[1] ?? m.light) as unknown as Float32List);
    gl.uniform1f(u('u_accent'), m.accent ? m.accentAmount ?? 0.6 : 0);
    gl.uniform1f(u('u_frameMerge'), s.frameMerge);
    gl.uniform1f(u('u_dispersion'), m.dispersion);
    gl.uniform1f(u('u_repetition'), m.repetition);
    gl.uniform1f(u('u_softness'), m.softness);
    gl.uniform1f(u('u_distortion'), m.distortion);
    setLook(gl, u, m);
    gl.uniform1i(u('u_hasSdf'), s.sdf ? 1 : 0);
    gl.uniform1i(u('u_sdf'), 0);
    gl.uniform1i(u('u_hasSdfTo'), s.sdf && s.sdfTo ? 1 : 0);
    gl.uniform1i(u('u_sdfTo'), 1);
    // The front runs from just above the shape to just below it, so nothing of it shows at either end.
    gl.uniform3f(u('u_pour'), -POUR_BAND + Math.max(0, Math.min(1, s.pour)) * (1 + 2 * POUR_BAND), POUR_BAND, s.bevel * 0.7);
    const cells = (s.change?.cells ?? []).slice(0, MAX_CELLS), at = new Float32Array(MAX_CELLS * 3);
    for (const [i, c] of cells.entries()) at.set([c.x, c.w / 2, c.t], i * 3);
    gl.uniform1i(u('u_change'), CHANGES.indexOf(s.change?.kind ?? 'pour'));
    gl.uniform1i(u('u_cells'), cells.length);
    gl.uniform3fv(u('u_cell'), at);
    gl.uniform2f(u('u_cellY'), s.change?.y ?? 0, s.change?.height ?? 1);
    if (s.sdf) {
      if (s.sdfTo) this.bind(gl, 1, s.sdfTo, s.sdf.data);
      this.bind(gl, 0, s.sdf, s.sdfTo?.data);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (this.canvas.width !== w) this.canvas.width = w;
    if (this.canvas.height !== h) this.canvas.height = h;
    ctx.globalCompositeOperation = 'copy';
    // GL's origin is bottom-left, so this surface sits at the bottom of the buffer.
    ctx.drawImage(g.canvas as CanvasImageSource, 0, g.canvas.height - h, w, h, 0, 0, w, h);
  }
}

/** Draws every visible surface at once, for a picture of the page right after it changed. */
export function renderLiquidNow(): void {
  for (const s of surfaces) { s.locate(); s.wake(); s.advance(0, false); s.wake(); }
}

let held = false;
/** Keeps every part as it is while a wave turns the page. A picture of them is on show, and the wave needs the whole graphics chip. */
export function holdLiquid(on: boolean): void { held = on; }

function tick(now: number): void {
  raf = 0;
  if (document.hidden || shared?.lost) return;
  const dt = last === 0 ? 1 / 60 : Math.min(0.05, (now - last) / 1000);
  last = now;
  let busy = false;
  let flowing = 0;
  for (const s of surfaces) {
    // One that has not been drawn yet has nothing to keep.
    if (held && s.canvas.width > 0) { busy = true; continue; }
    const mayFlow = !s.wantsFlow || ++flowing <= config.maxFlowing;
    if (s.advance(dt, mayFlow)) busy = true;
  }
  if (busy && raf === 0) raf = requestAnimationFrame(tick);
}
