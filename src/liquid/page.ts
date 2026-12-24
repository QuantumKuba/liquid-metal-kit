/**
 * Page-wide liquid metal. The page leans in towards a point, then a crest of
 * metal runs out through it, bending and blurring what it passes.
 *
 * - `ripplePage` plays over a page that stays the same (a toast arriving).
 * - `floodPage` turns the page: the old view is ahead of the metal, the new one behind.
 *
 * The idea, the lean and its timing follow liquid-glass by Bilal Abdullah
 * Gürşen (MIT), which credits glimm by Noman Ijaz (MIT) and Distortion Waves by
 * Jakub Antalik (MIT). The shader, the metal and the turn here are our own.
 * A page cannot be read by WebGL, so what bends is a picture of it, shown only
 * where it differs from the live page.
 */
import { compileShader, linkProgram } from '../engine/shaders';
import { drawDom } from './dom-snapshot';
import { GLSL_LOOKS, lookOf, setLook, withLook } from './effects/looks';
import { resolveMaterial, type LiquidMaterial, type LiquidMaterialName } from './materials';
import { GLSL_CHROME, GLSL_NOISE, LIQUID_VERT } from './shader';
import { forgetFills } from './parts';
import { prefersReducedMotion, renderLiquidNow } from './surface';
import { LIQUID_WAVES, type LiquidWaveName } from './waves';
import { WavePicture, type WaveKind } from './waves/core';

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D u_old, u_new;
uniform vec2 u_size, u_at, u_axis;   // u_axis is 0 for a ring around u_at
uniform float u_dpr, u_time, u_lean, u_front, u_width, u_ring, u_metal, u_accent, u_dispersion, u_softness;
uniform bool u_turn, u_cover;
uniform vec3 u_light, u_dark, u_accentA, u_accentB;
out vec4 fragColor;
${GLSL_NOISE}
${GLSL_CHROME}
${GLSL_LOOKS}
float along(vec2 p){ return dot(u_axis, u_axis) > 0. ? dot(p - u_at, u_axis) : length(p - u_at); }
// Distance ahead of the crest. The front wavers, so it never reads as a drawn circle.
float ahead(vec2 p){ return along(p) - u_front - u_width*.22*snoise(p/240. + vec2(u_time*.35, 0.)); }
// Height of the metal: a rope along the crest that beads and leaves drops in its wake.
float metal(vec2 p){
  float s = ahead(p), T = max(u_metal, .5);
  float wake = exp(-pow((s + u_width*.55) / (u_width*.7), 2.));
  return T*(1.7*exp(-s*s/(2.*T*T)) - 1.) + T*1.25*wake*snoise(p/max(T*3.4, 62.) - vec2(0., u_time*.5));
}
vec3 page(vec2 p, float lod, bool fresh){
  vec2 q = clamp(p / u_size, 0., 1.);
  return fresh ? textureLod(u_new, q, lod).rgb : textureLod(u_old, q, lod).rgb;
}
vec3 soft(vec2 p, float r, bool fresh){
  if (r < .4) return page(p, 0., fresh);
  float lod = max(0., log2(r*u_dpr/5.));
  vec3 c = page(p, lod, fresh);
  for (int i = 1; i < 16; i++) {
    float f = float(i), a = f*2.39996;
    c += page(p + vec2(cos(a), sin(a))*sqrt(f/16.)*r, lod, fresh);
  }
  return c / 16.;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x/u_dpr, u_size.y - gl_FragCoord.y/u_dpr);
  vec2 away = p - u_at;
  float far = length(away), s = ahead(p), u = s / u_width;
  vec2 dir = dot(u_axis, u_axis) > 0. ? u_axis : away / max(far, .001);
  bool fresh = u_turn && s < 0.;

  float near = exp(-far / 190.);
  vec2 move = away * u_lean * .17 * near;
  float blur = 22. * u_lean * near * near * smoothstep(40., 130., far);
  float crest = exp(-u*u), trough = exp(-pow((u + 2.2)/1.2, 2.));
  move -= dir * (crest*34. - trough*13.) * u_ring;
  blur += 17. * u_ring * exp(-pow((u*.55 + .25)/.9, 2.));

  float shown = smoothstep(.2, 1.2, length(move) + blur);
  // A turn hides the seam between the two pages under its own picture.
  if (u_turn) shown = max(shown, smoothstep(2.4, 1.6, abs(u)));
  if (u_cover && s > 0.) shown = 1.;
  float h = u_ring > .001 && abs(u) < 3.5 ? metal(p) : -1.;
  if (shown <= 0. && h <= -1.) { fragColor = vec4(0.); return; }

  vec3 c = vec3(0.);
  if (shown > 0.) {
    c = soft(p + move, blur, fresh);
    float split = crest * u_ring * 5.;
    if (split > .3) {
      float lod = max(0., log2(max(blur, 1.)*u_dpr/5.));
      c.r = page(p + move + dir*split, lod, fresh).r;
      c.b = page(p + move - dir*split, lod, fresh).b;
    }
    // The metal's colour washes over the page just behind it.
    float wash = u_accent * .5 * u_ring * exp(-pow((u + .9)/1.1, 2.));
    c = mix(c, mix(u_accentA, u_accentB, smoothstep(-.5, .5, snoise(p/320. + u_time*.2))), wash);
  }
  vec4 o = vec4(c*shown, shown);

  float a = smoothstep(0., 1.4, h) * smoothstep(0., .12, u_ring);
  if (a > 0.) {
    float e = 1.;
    vec2 n = -vec2(metal(p + vec2(e, 0.)) - h, metal(p + vec2(0., e)) - h) / e;
    float l = length(n);
    n *= min(1., 1./max(l, .001)) * (1. - smoothstep(0., u_metal*.9, h)*.55);
    vec2 q = p / 150.;
    float noise = snoise(q*.9 + vec2(u_time*.3, -u_time*.4));
    float d = (q.x*.55 + q.y*.85 + n.y*.5 + n.x*.3 + noise*.2)*1.5 - u_time*.5;
    float split = u_dispersion*.13, b = .02 + u_softness*.1 + min(fwidth(d), .25);
    vec3 m = vec3(chrome(u_light.r, u_dark.r, fract(d + split), b), chrome(u_light.g, u_dark.g, fract(d), b), chrome(u_light.b, u_dark.b, fract(d - split*1.3), b));
    float lum = dot(m, vec3(.2126, .7152, .0722));
    vec3 ink = mix(u_accentA, u_accentB, smoothstep(-.35, .35, snoise(q*.6 + 7.3)));
    m = mix(m, ink*(.3 + .85*lum) + .3*lum*lum*lum, smoothstep(1. - 2.*u_accent - .45, 1. - 2.*u_accent + .45, snoise(q*.5 - u_time*.1)));
    m = clamp(m + u_light*max(0., -n.y)*.28, 0., 1.) * (1. - .38*max(0., n.y));
#ifdef LOOK
    m = look(Spot(p, q, p/u_size, h, 1. - smoothstep(0., u_metal*.9, h), n, u_time*1.6, false));
#endif
    o = vec4(m*a, a) + o*(1. - a);
  }
  fragColor = o;
}`;

interface Stage {
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  use: (look: number) => (name: string) => WebGLUniformLocation | null;
  textures: [WebGLTexture | null, WebGLTexture | null];
}
let stage: Stage | null | undefined;

function getStage(): Stage | null {
  if (stage !== undefined) return stage;
  stage = null;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  try {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const made = new Map<number, { program: WebGLProgram; u: ReturnType<Stage['use']> }>();
    const use: Stage['use'] = (look) => {
      let known = made.get(look);
      if (!known) {
        const program = linkProgram(gl, compileShader(gl, gl.VERTEX_SHADER, LIQUID_VERT), compileShader(gl, gl.FRAGMENT_SHADER, withLook(FRAG, look)));
        const at = new Map<string, WebGLUniformLocation | null>();
        known = { program, u: (name) => {
          if (!at.has(name)) at.set(name, gl.getUniformLocation(program, name));
          return at.get(name) ?? null;
        } };
        made.set(look, known);
      }
      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL method, not a React hook
      gl.useProgram(known.program);
      gl.uniform1i(known.u('u_old'), 0);
      gl.uniform1i(known.u('u_new'), 1);
      return known.u;
    };
    use(0);
    canvas.setAttribute('aria-hidden', 'true');
    canvas.setAttribute('data-liquid-skip', '');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483000;pointer-events:none;view-transition-name:liquid-flood';
    // A lost context is not worth restoring for an ornament: the next call starts afresh.
    canvas.addEventListener('webglcontextlost', () => { active?.end(); stage = undefined; });
    stage = { canvas, gl, use, textures: [gl.createTexture(), gl.createTexture()] };
  } catch (e) {
    console.warn('[liquid] page effect unavailable', e);
  }
  return stage;
}

function backgroundOf(el: Element | null): string {
  for (let a = el; a; a = a.parentElement) {
    const c = getComputedStyle(a).backgroundColor;
    if (c && c !== 'transparent' && !/,\s*0\)$|\/\s*0\)$/.test(c)) return c;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes('dark') ? '#000' : '#fff';
}

type Point = { x: number; y: number };
const ease = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (t: number) => Math.max(0, Math.min(1, t));

class Run {
  over = false;
  lean = 0; front = -1e4; ring = 0; turn = false; cover = false;
  private readonly started = performance.now();
  private readonly w = innerWidth;
  private readonly h = innerHeight;
  /** Large screens are drawn a little coarser; what shows is blurred anyway. */
  private readonly dpr = Math.min(devicePixelRatio || 1, 2, Math.max(1, Math.sqrt(3.2e6 / (innerWidth * innerHeight))));
  private waiting: (() => void) | null = null;

  private readonly s: Stage;
  readonly at: Point;
  readonly axis: Point;
  readonly width: number;
  private readonly metal: number;
  private readonly m: LiquidMaterial;
  private readonly skip?: (el: Element) => boolean;

  constructor(s: Stage, at: Point, axis: Point, width: number, metal: number, m: LiquidMaterial, skip?: (el: Element) => boolean) {
    this.s = s;
    this.at = at;
    this.axis = axis;
    this.width = width;
    this.metal = metal;
    this.m = m;
    this.skip = skip;
    s.canvas.width = Math.round(this.w * this.dpr);
    s.canvas.height = Math.round(this.h * this.dpr);
    addEventListener('resize', this.end);
    document.addEventListener('visibilitychange', this.end);
    if (!this.skip) return;
    addEventListener('scroll', this.end, { capture: true, passive: true });
  }
  /** Farthest the crest has to go to leave the screen. */
  get reach(): number {
    if (this.axis.x || this.axis.y) return (this.axis.x ? this.w : this.h) + this.width * 3;
    return Math.max(...[[0, 0], [this.w, 0], [0, this.h], [this.w, this.h]].map(([x, y]) => Math.hypot(x - this.at.x, y - this.at.y))) + this.width * 3;
  }
  get canvas(): HTMLCanvasElement { return this.s.canvas; }
  shoot(slot: 0 | 1): void {
    const { gl, textures } = this.s, c = document.createElement('canvas');
    c.width = this.s.canvas.width; c.height = this.s.canvas.height;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.scale(c.width / this.w, c.height / this.h);
    ctx.fillStyle = backgroundOf(document.body);
    ctx.fillRect(0, 0, this.w, this.h);
    const region = { left: 0, top: 0, right: this.w, bottom: this.h };
    drawDom(ctx, document.body, { origin: region, region, skip: (el) => el.hasAttribute('data-liquid-skip') || !!this.skip?.(el) });
    gl.activeTexture(slot ? gl.TEXTURE1 : gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textures[slot]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  draw(): void {
    const { gl, use, canvas } = this.s, m = this.m, u = use(lookOf(m));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u('u_size'), this.w, this.h);
    gl.uniform2f(u('u_at'), this.at.x, this.at.y);
    gl.uniform2f(u('u_axis'), this.axis.x, this.axis.y);
    for (const [k, v] of Object.entries({
      u_dpr: canvas.width / this.w, u_time: (performance.now() - this.started) / 1000, u_lean: this.lean, u_front: this.front, u_width: this.width,
      u_ring: this.ring, u_metal: this.metal, u_accent: m.accent ? m.accentAmount ?? 0.6 : 0, u_dispersion: m.dispersion, u_softness: m.softness,
    })) gl.uniform1f(u(k), v);
    setLook(gl, u, m);
    gl.uniform1i(u('u_turn'), this.turn ? 1 : 0);
    gl.uniform1i(u('u_cover'), this.cover ? 1 : 0);
    gl.uniform3f(u('u_light'), ...m.light);
    gl.uniform3f(u('u_dark'), ...m.dark);
    gl.uniform3f(u('u_accentA'), ...(m.accent?.[0] ?? m.light));
    gl.uniform3f(u('u_accentB'), ...(m.accent?.[1] ?? m.light));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  /** Draws `ms` of frames; `frame` gets 0..1. Ends early with the run, so nothing waits on a hidden tab. */
  play(ms: number, frame: (k: number) => void): Promise<void> {
    return new Promise((done) => {
      if (this.over) { done(); return; }
      const began = performance.now();
      let id = 0;
      const finish = () => { cancelAnimationFrame(id); this.waiting = null; done(); };
      this.waiting = finish;
      const tick = () => {
        const k = clamp01((performance.now() - began) / ms);
        frame(k);
        this.draw();
        if (k >= 1) finish(); else id = requestAnimationFrame(tick);
      };
      tick();
    });
  }
  end = (): void => {
    if (this.over) return;
    this.over = true;
    removeEventListener('resize', this.end);
    removeEventListener('scroll', this.end, { capture: true });
    document.removeEventListener('visibilitychange', this.end);
    this.s.canvas.remove();
    if (active === this) active = null;
    this.waiting?.();
  };
}
/** What is playing over the page now. A turn is never cut short by a ripple. */
let active: { readonly turn: boolean; end: () => void } | null = null;

function begin(...a: [Point, Point, number, number, LiquidMaterial, ((el: Element) => boolean)?]): Run | null {
  if (typeof document === 'undefined' || document.hidden || prefersReducedMotion()) return null;
  const s = getStage();
  if (!s) return null;
  active?.end();
  const run = new Run(s, ...a);
  active = run;
  return run;
}

export interface RipplePageOptions {
  material?: LiquidMaterialName | LiquidMaterial;
  /** Elements left out of the picture, such as what is arriving. `data-liquid-skip` always is. */
  skip?: (el: Element) => boolean;
  /** Thickness of the metal on the crest, CSS px. 0 bends and blurs only. */
  metal?: number;
}

/**
 * The page leans in towards a point, lets go, and a crest floods outwards over
 * the whole screen. Returns a function that stops it, or null when nothing
 * plays: reduced motion, no WebGL2, a hidden tab, or a `floodPage` in progress.
 */
export function ripplePage(at: Point, { material, skip = () => false, metal = 7 }: RipplePageOptions = {}): (() => void) | null {
  if (active?.turn) return null;
  const run = begin(at, { x: 0, y: 0 }, 92, metal, resolveMaterial(material), skip);
  if (!run) return null;
  run.shoot(0);
  run.draw();
  document.body.appendChild(run.canvas);
  void run.play(340, (k) => { run.lean = ease(k) * k; })
    .then(() => run.play(1500, (k) => {
      const since = k * 1500;
      run.lean = Math.max(0, 1 - since / 240) ** 2;
      run.front = 30 + (1 - (1 - k) ** 2) * run.reach;
      run.ring = ease(clamp01(since / 150)) * (1 - k) ** 0.9;
    }))
    .then(run.end);
  return run.end;
}

export type FloodFrom = Element | Point | 'top' | 'bottom' | 'left' | 'right';
export interface FloodPageOptions {
  /** Turns the page. The new view must be there when it returns or resolves; in React wrap the update in `flushSync`. */
  change: () => unknown;
  /** What the page waits on first. It leans in meanwhile. */
  work?: Promise<unknown>;
  /** A side of the screen, or an element or point the metal opens from. Default `top`. */
  from?: FloodFrom;
  material?: LiquidMaterialName | LiquidMaterial;
  /** Length of the crossing, ms. */
  duration?: number;
  /** Turn the page with one of the waves of `LiquidWave` instead, such as `sweep`. It then starts from the side that wave usually does. */
  wave?: LiquidWaveName | WaveKind;
}

const STYLE = `
::view-transition{pointer-events:none}
::view-transition-group(root),::view-transition-new(root),::view-transition-group(liquid-flood),::view-transition-new(liquid-flood){animation:none}
::view-transition-image-pair(root){isolation:auto}
::view-transition-new(root),::view-transition-old(root){mix-blend-mode:normal}
::view-transition-old(root){z-index:1;animation:liquid-hold 20s;mask:var(--liquid-cut);-webkit-mask:var(--liquid-cut)}
::view-transition-group(liquid-flood){z-index:2}
::view-transition-old(liquid-flood){display:none}
@keyframes liquid-hold{from{opacity:1}to{opacity:1}}`;

const SIDES = { top: { x: 0, y: 1 }, bottom: { x: 0, y: -1 }, left: { x: 1, y: 0 }, right: { x: -1, y: 0 } } as const;

/** `floodPage` with a wave: the wave paints a picture of the page, and the page itself is cut along its front. */
async function wavePage(kind: WaveKind, { change, work, from, material, duration = kind.duration }: Omit<FloodPageOptions, 'wave'>): Promise<void> {
  const still = typeof document === 'undefined' || document.hidden || prefersReducedMotion();
  const canvas = still ? null : document.createElement('canvas');
  let picture: WavePicture | null = null;
  if (canvas) {
    const width = innerWidth, height = innerHeight, start = from ?? (kind.from === 'press' ? { x: width / 2, y: height / 2 } : kind.from);
    let at: Point, axis: Point = { x: 0, y: 0 };
    if (typeof start === 'string') {
      axis = SIDES[start];
      at = { x: start === 'left' ? 0 : start === 'right' ? width : width / 2, y: start === 'top' ? 0 : start === 'bottom' ? height : height / 2 };
    } else if ('getBoundingClientRect' in start) { const r = start.getBoundingClientRect(); at = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    else at = start;
    picture = WavePicture.create(canvas, { kind, width, height, at, axis, material: resolveMaterial(material) });
  }
  if (!canvas || !picture) { await work; await change(); return; }

  const p = picture, root = document.documentElement, style = document.createElement('style');
  let over = false, frame = 0, vt: ViewTransition | undefined, waiting: (() => void) | null = null;
  const end = () => { over = true; waiting?.(); };
  const mine = { turn: true, end };
  const shoot = (slot: 0 | 1) => p.shoot(slot, document.body, undefined, { left: 0, top: 0 });
  /** Runs on to `to`, or for as long as `held` says so. */
  const play = (to: number, held?: () => boolean) => new Promise<void>((done) => {
    let last = 0;
    waiting = () => { cancelAnimationFrame(frame); waiting = null; done(); };
    const tick = (now: number) => {
      if (last) p.k = Math.min(to, p.k + Math.min(50, now - last) / duration);
      last = now;
      if (vt) root.style.setProperty('--liquid-cut', p.cut);
      p.draw();
      if (over || (p.k >= to && !held?.())) waiting?.(); else frame = requestAnimationFrame(tick);
    };
    if (over) waiting(); else frame = requestAnimationFrame(tick);
  });
  active?.end();
  active = mine;
  addEventListener('resize', end);
  document.addEventListener('visibilitychange', end);
  try {
    canvas.setAttribute('aria-hidden', 'true');
    canvas.setAttribute('data-liquid-skip', '');
    canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483000;pointer-events:none;view-transition-name:liquid-flood';
    shoot(0);
    p.draw();
    document.body.appendChild(canvas);
    let pending = work !== undefined;
    const settled = work?.finally(() => { pending = false; });
    settled?.catch(() => {});
    // The page leans in, and stays so for as long as the work takes.
    await play(0.045, () => pending);
    await settled;
    if (over) { await change(); return; }
    shoot(0); // it may have changed while it waited
    const fresh = () => { forgetFills(); renderLiquidNow(); shoot(1); };
    if (typeof document.startViewTransition === 'function') {
      style.textContent = STYLE;
      document.head.appendChild(style);
      root.style.setProperty('--liquid-cut', p.cut);
      vt = document.startViewTransition(async () => { await change(); fresh(); });
      // The browser may refuse to animate; the page has still turned.
      vt.finished.catch(() => {});
      vt.ready.catch(() => {});
      await vt.updateCallbackDone;
      await vt.ready.catch(end);
    } else {
      p.cover = true;
      p.draw();
      await change();
      fresh();
    }
    await play(1);
  } finally {
    removeEventListener('resize', end);
    document.removeEventListener('visibilitychange', end);
    if (active === mine) active = null;
    canvas.remove();
    p.destroy();
    vt?.skipTransition();
    style.remove();
    root.style.removeProperty('--liquid-cut');
  }
}

/**
 * Turns the page behind a flood of liquid metal. `change` always runs exactly
 * once, also where nothing can play. Resolves when the metal has left the
 * screen; rejects if `work` or `change` does.
 */
export async function floodPage({ change, work, from: asked, material, duration: length, wave }: FloodPageOptions): Promise<void> {
  if (wave) return wavePage(typeof wave === 'string' ? LIQUID_WAVES[wave] : wave, { change, work, from: asked, material, duration: length });
  const from = asked ?? 'top', duration = length ?? 1500;
  const w = typeof window === 'undefined' ? 0 : innerWidth, h = typeof window === 'undefined' ? 0 : innerHeight;
  const sides = { top: [w / 2, 0, 0, 1], bottom: [w / 2, h, 0, -1], left: [0, h / 2, 1, 0], right: [w, h / 2, -1, 0] } as const;
  let at: Point, axis: Point = { x: 0, y: 0 };
  if (typeof from === 'string') { const [x, y, ax, ay] = sides[from]; at = { x, y }; axis = { x: ax, y: ay }; }
  else if ('getBoundingClientRect' in from) { const r = from.getBoundingClientRect(); at = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  else at = from;

  const run = begin(at, axis, 130, 24, resolveMaterial(material));
  if (!run) { await work; await change(); return; }
  const style = document.createElement('style');
  const root = document.documentElement;
  let vt: ViewTransition | undefined;
  try {
    run.shoot(0);
    run.draw();
    document.body.appendChild(run.canvas);
    let pending = work !== undefined;
    const settled = work?.finally(() => { pending = false; });
    settled?.catch(() => {});
    await run.play(320, (k) => { run.lean = (pending ? 0.4 : 1) * ease(k); });
    await settled;
    const lean = run.lean;
    await run.play(180, (k) => { run.lean = lean + (1 - lean) * ease(k); });
    if (run.over) { await change(); return; }
    run.shoot(0); // it may have changed while it waited

    const cut = () => {
      const r = Math.max(0, run.front);
      const to = axis.x ? (axis.x > 0 ? 'right' : 'left') : axis.y > 0 ? 'bottom' : 'top';
      root.style.setProperty('--liquid-cut', axis.x || axis.y
        ? `linear-gradient(to ${to},transparent ${r}px,#000 ${r}px)`
        : `radial-gradient(circle at ${at.x}px ${at.y}px,transparent ${r}px,#000 ${r}px)`);
    };
    // The metal on the page has to match the new view before its picture is taken.
    const fresh = () => { forgetFills(); renderLiquidNow(); run.shoot(1); };
    run.front = -run.width * 1.5;
    run.turn = true;
    if (typeof document.startViewTransition === 'function') {
      style.textContent = STYLE;
      document.head.appendChild(style);
      cut();
      vt = document.startViewTransition(async () => { await change(); fresh(); });
      // The browser may refuse to animate; the page has still turned.
      vt.finished.catch(() => {});
      vt.ready.catch(() => {});
      await vt.updateCallbackDone;
      await vt.ready.catch(() => { run.end(); });
    } else {
      run.cover = true;
      run.draw();
      await change();
      fresh();
    }
    const start = run.front, reach = run.reach;
    await run.play(duration, (k) => {
      run.lean = Math.max(0, 1 - (k * duration) / 260) ** 2;
      run.front = start + (1 - (1 - k) ** 1.7) * (reach - start);
      run.ring = ease(clamp01((k * duration) / 160)) * (1 - 0.35 * k);
      if (vt) cut();
    });
  } finally {
    run.end();
    vt?.skipTransition();
    style.remove();
    root.style.removeProperty('--liquid-cut');
  }
}
