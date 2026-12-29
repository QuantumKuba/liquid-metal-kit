/** What the liquid controls share: a canvas that fills its parent, their stylesheet, and small shape helpers. */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { canvasStyle, clamp01, CSS_METAL, ringMask } from './components';
import { hexToUnit, type LiquidMaterial } from './materials';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidBody, type LiquidStep, type LiquidSurface } from './surface';
import { useIsoLayoutEffect, useLiquidSurface, type LiquidMaterialProp } from './useLiquidSurface';

const CSS = `
:where(.lm){--liquid-panel:#0e1112;--liquid-ink:#eceeef;--liquid-soft:#9ba1a6;--liquid-line:#ffffff1c;--liquid-danger:#ff8a80;box-sizing:border-box;position:relative;color:var(--liquid-ink);-webkit-tap-highlight-color:transparent}
:where(.lm *){box-sizing:border-box}
:where(button.lm,a.lm,.lm button){font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;text-decoration:none}
:where(.lm button:disabled,button.lm:disabled,.lm [aria-disabled=true]){cursor:not-allowed;opacity:.45}
:where(button.lm,a.lm,.lm button,.lm [tabindex]):focus-visible{outline:2px solid var(--liquid-ink);outline-offset:3px;border-radius:var(--lm-r,8px)}
.lm-label{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;transition:opacity .2s}
.lm-btn{display:inline-flex;align-items:center;justify-content:center;font-weight:550;user-select:none;touch-action:manipulation;flex:none;vertical-align:middle}
.lm-btn[data-solid]{color:#0b0d0e}
.lm-btn[aria-busy=true] .lm-label{opacity:.62}
.lm-tabs{display:inline-flex;user-select:none;-webkit-user-select:none;touch-action:pan-y}
.lm-tabs[aria-orientation=vertical]{flex-direction:column;align-items:stretch;touch-action:pan-x}
:where(.lm-tabs>button){min-height:var(--lm-item,36px);padding:0 14px;font-size:14px;font-weight:550}
.lm-tabs>button,.lm-bar>*{color:var(--liquid-soft);transition:color .2s}
.lm-tabs>button[aria-checked=true],.lm-tabs>button[data-under]{color:var(--liquid-ink)}
.lm-bar>[aria-current],.lm-bar>[data-under]{color:#0b0d0e}
.lm-tabs[data-held]>button:not([data-under]),.lm-bar[data-held]>:not([data-under]){color:var(--liquid-soft)}
.lm-words{position:relative;display:inline-flex;box-sizing:content-box;margin:-12px;padding:12px;overflow:hidden;white-space:pre;transition:width .3s cubic-bezier(.2,.8,.2,1);-webkit-mask:linear-gradient(90deg,transparent,#000 9px,#000 calc(100% - 9px),transparent);mask:linear-gradient(90deg,transparent,#000 9px,#000 calc(100% - 9px),transparent)}
.lm-words>:first-child{position:absolute;visibility:hidden}
.lm-letter{animation:lm-letter .28s cubic-bezier(.2,.8,.2,1) both}
@keyframes lm-letter{from{opacity:0;filter:blur(8px)}}
.lm-swap{display:inline-flex;animation:lm-swap .3s cubic-bezier(.2,.8,.2,1) both}
@keyframes lm-swap{from{opacity:0;transform:scale(.5)}}
.lm-draw{stroke-dasharray:20;animation:lm-draw .45s .1s cubic-bezier(.3,.9,.3,1) both}
@keyframes lm-draw{from{stroke-dashoffset:20}}
.lm-float{position:absolute;left:50%;top:0;max-width:calc(100% - 10px);overflow:hidden;text-overflow:ellipsis;padding:.24em .66em;border-radius:99px;line-height:1.2;white-space:nowrap;color:var(--liquid-ink);background:color-mix(in srgb,var(--liquid-panel) 70%,transparent);-webkit-backdrop-filter:blur(9px) saturate(1.3);backdrop-filter:blur(9px) saturate(1.3);box-shadow:inset 0 0 0 1px var(--liquid-line),0 4px 14px #00000040;will-change:transform}
.lm-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.lm-layer{position:fixed;z-index:2147482000;font-size:15px;outline:none}
.lm-layer>.lm-body{position:relative;opacity:0;transform:translateY(-4px);transition:opacity .1s,transform .1s}
.lm-layer[data-open]>.lm-body{opacity:1;transform:none;transition:opacity .2s .13s,transform .35s .1s cubic-bezier(.2,.9,.3,1)}
.lm-layer>canvas{transition:opacity .12s .18s}
.lm-layer:not([data-open])>canvas{opacity:0}
.lm-list{position:relative;padding:6px;overflow:auto;overscroll-behavior:contain}
.lm-row{position:relative;display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:0 12px;text-align:left;white-space:nowrap;outline:none;cursor:pointer;user-select:none}
.lm-row>.lm-grow{flex:1}
.lm-row>.lm-hint{color:var(--liquid-soft);font-size:13px;padding-left:20px}
.lm-row[data-danger]{color:var(--liquid-danger)}
.lm-row[aria-disabled=true]{opacity:.42;cursor:not-allowed}
.lm-mark{width:16px;flex:none;display:inline-flex}
.lm-sep{height:1px;margin:6px 12px;background:var(--liquid-line)}
.lm-head{padding:8px 12px 4px;font-size:13px;color:var(--liquid-soft)}
.lm-dialog{border:0;padding:0;margin:auto;background:none;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:visible;outline:none}
.lm-dialog::backdrop{background:#000;opacity:0;transition:opacity .28s}
.lm-dialog[data-open]::backdrop{opacity:var(--lm-dim,.6)}
.lm-dialog>.lm-body{position:relative;padding:28px;overflow:auto;max-height:calc(100dvh - 32px);opacity:0;transform:scale(.97);transition:opacity .12s,transform .12s}
.lm-dialog[data-open]>.lm-body{opacity:1;transform:none;transition:opacity .24s .14s,transform .4s .1s cubic-bezier(.2,.9,.3,1)}
.lm-dialog>canvas{transition:opacity .12s .16s}
.lm-dialog:not([data-open])>canvas{opacity:0}
.lm-acc{display:flex;flex-direction:column}
.lm-acc-item{position:relative;transition:margin .45s cubic-bezier(.3,1.25,.4,1)}
.lm-acc-item[data-open]:not(:first-child){margin-top:14px}
.lm-acc-item[data-open]:not(:last-child){margin-bottom:14px}
.lm-acc-item+.lm-acc-item:not([data-open])::before{content:"";position:absolute;inset:0 18px auto;height:1px;background:var(--liquid-line)}
.lm-acc-item[data-open]+.lm-acc-item::before{opacity:0}
.lm-acc h3{margin:0;font:inherit}
.lm-acc-head{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:56px;padding:0 20px!important;text-align:left;font-weight:550!important}
.lm-acc-head svg{flex:none;transition:transform .45s cubic-bezier(.3,1.4,.4,1)}
.lm-acc-item[data-open] .lm-acc-head svg{transform:rotate(180deg)}
.lm-acc-panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.3,1.1,.4,1)}
.lm-acc-item[data-open] .lm-acc-panel{grid-template-rows:1fr}
.lm-acc-panel>div{overflow:hidden;min-height:0}
.lm-acc-panel>div>div{padding:0 20px 20px;color:var(--liquid-soft)}
.lm-field{display:flex;align-items:center;gap:10px;width:100%}
.lm-field input{flex:1;min-width:0;width:100%;height:100%;font:inherit;font-size:16px;color:inherit;background:none;border:0;outline:none;padding:0}
.lm-field input::placeholder{color:var(--liquid-soft);opacity:1}
.lm-shake{animation:lm-shake .42s}
@keyframes lm-shake{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(2px)}}
.lm-error{color:var(--liquid-danger);font-size:14px;margin-top:8px;animation:lm-rise .28s cubic-bezier(.2,.9,.3,1)}
@keyframes lm-rise{from{opacity:0;transform:translateY(-6px)}}
.lm-count{display:inline-flex;font-variant-numeric:tabular-nums;line-height:1.2;white-space:pre}
.lm-digit{display:inline-block;vertical-align:top;height:1.2em;overflow:hidden;mask:linear-gradient(transparent,#000 22%,#000 78%,transparent)}
.lm-digit>span{display:block;transition:transform .7s cubic-bezier(.3,1.25,.4,1)}
.lm-digit>span>span{display:block;height:1.2em;text-align:center}
.lm-marquee{display:flex;overflow:hidden;position:relative;mask:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent)}
.lm-marquee>span{flex:none;padding-right:1.6em;animation:lm-run var(--lm-loop,9s) linear infinite}
.lm-marquee:hover>span{animation-play-state:paused}
@keyframes lm-run{to{transform:translateX(-100%)}}
.lm-slides{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;outline-offset:4px;cursor:grab}
.lm-slides[data-drag]{cursor:grabbing;scroll-snap-type:none;user-select:none}
.lm-slides::-webkit-scrollbar,.lm-reel::-webkit-scrollbar{display:none}
.lm-slides>*{flex:none;scroll-snap-align:center;transform-origin:center}
.lm-reel{height:200px;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;padding:80px 0;overscroll-behavior:contain;perspective:420px;mask:linear-gradient(transparent,#000 34%,#000 66%,transparent);outline:none;cursor:grab}
.lm-reel>div{height:40px;line-height:40px;padding:0 12px;text-align:center;scroll-snap-align:center;font-variant-numeric:tabular-nums;white-space:nowrap;user-select:none}
.lm-reel:focus-visible{outline:none!important}.lm-reel:focus-visible>[data-on]{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}
.lm-toasts{position:fixed;z-index:2147482500;width:min(360px,calc(100vw - 32px));outline:none;list-style:none;margin:0;padding:0;font-size:15px;pointer-events:none}
.lm-toast{position:absolute;inset-inline:0;pointer-events:auto;touch-action:none;transition:transform .5s cubic-bezier(.25,1.2,.4,1),opacity .25s}
.lm-toast>.lm-body{position:relative;display:flex;gap:12px;align-items:center;padding:14px 16px;min-height:64px;transition:opacity .25s .1s}
.lm-toast[data-gone]{pointer-events:none}
.lm-shine{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(260px circle at var(--lm-x,50%) var(--lm-y,0%),#ffffff14,transparent 70%)}
.lm-card:hover>.lm-shine{opacity:1}
@media(prefers-reduced-motion:reduce){.lm,.lm *,.lm::backdrop{transition:none!important;animation-duration:.01s!important}.lm-marquee>span{animation:none!important}.lm-marquee>span+span{display:none}}
`;

const EARLY = ':where(html:not(:has(#liquid-metal-css)) .lm';
/**
 * What the build writes to styles.css, for pages rendered on a server. The property tells `useKitStyles` that it is there.
 * Until JavaScript runs there is no metal, and dark text on a solid part could not be read: it gets the still look.
 */
export const PAGE_CSS = `:root{--liquid-metal-css:1}${CSS}${EARLY}-btn){border-radius:var(--lm-r);box-shadow:inset 0 0 0 1.5px #a9adb5}
${EARLY}[data-solid]){background:${CSS_METAL};box-shadow:none}
`;

/** Adds the stylesheet once. Every rule can be overridden: colours through the --liquid-* properties. */
export function useKitStyles(): void {
  useIsoLayoutEffect(() => {
    if (document.getElementById('liquid-metal-css')) return;
    const el = document.createElement('style');
    el.id = 'liquid-metal-css';
    // With styles.css on the page only the id is needed, as the sign that the kit has started.
    if (!getComputedStyle(document.documentElement).getPropertyValue('--liquid-metal-css')) el.textContent = CSS;
    document.head.prepend(el);
  }, []);
}

export interface MetalProps {
  step: LiquidStep;
  material?: LiquidMaterialProp;
  flowing?: boolean;
  bleed?: number;
  /** Filled in with the surface, to wake it from an event. */
  api?: { current: LiquidSurface | null };
  /** Still look without WebGL2. */
  still?: CSSProperties;
  onResize?: (s: LiquidSurface) => void;
}

/** A liquid canvas over its positioned parent. */
export function Metal({ step, material, flowing, bleed = 0, api, still, onResize }: MetalProps) {
  const host = useRef<HTMLElement | null>(null), canvas = useRef<HTMLCanvasElement | null>(null);
  useKitStyles();
  const { surface, fallback } = useLiquidSurface(host, canvas, { step, material, flowing, bleed, onResize });
  useIsoLayoutEffect(() => { if (api) api.current = surface.current; });
  if (fallback) return <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', pointerEvents: 'none', ...still }} />;
  return <canvas ref={(c) => { canvas.current = c; if (c) host.current = c.parentElement; }} aria-hidden="true" width={0} height={0} style={canvasStyle(bleed)} />;
}
export const stillSolid = (radius: number | string): CSSProperties => ({ background: CSS_METAL, borderRadius: radius });
export const stillRim = (radius: number | string, t = 1.5): CSSProperties => ({ background: CSS_METAL, borderRadius: radius, ...ringMask(t) });
export const stillPanel = (radius: number | string): CSSProperties => ({ background: 'var(--liquid-panel)', boxShadow: 'inset 0 0 0 1.5px #a9adb5', borderRadius: radius });

/** A value that keeps its identity across renders. */
export function useOnce<T>(make: () => T): T {
  const box = useRef<T | null>(null);
  box.current ??= make();
  return box.current;
}
export function useFixedMaterial(make: () => LiquidMaterial | LiquidMaterialProp, deps: unknown[]): LiquidMaterialProp {
  // biome-ignore lint/correctness/useExhaustiveDependencies: the caller names them
  return useMemo(make, deps);
}

export type Fill = readonly [number, number, number, number];
/** The panel colour set in CSS, for the inside of a metal rim. Hex only. */
export function panelFill(el: Element | null | undefined): Fill {
  const now = performance.now(), known = el && fills.get(el);
  // Read again now and then, so a change of theme reaches metal that is moving.
  if (known && now - known.at < 250) return known.fill;
  const [r, g, b] = hexToUnit((el && getComputedStyle(el).getPropertyValue('--liquid-panel')) || '#0e1112');
  const fill: Fill = [r, g, b, 1];
  if (el) fills.set(el, { at: now, fill });
  return fill;
}
let fills = new WeakMap<Element, { at: number; fill: Fill }>();
export function forgetFills(): void { fills = new WeakMap(); }

/** Keeps a panel's contents inside its metal while the metal is still growing. */
export function clipTo(content: Element | null, body: LiquidBody | null, s: LiquidSurface, bleed: number): void {
  if (!(content instanceof HTMLElement)) return;
  const W = s.width - 2 * bleed, H = s.height - 2 * bleed;
  if (!body) { content.style.clipPath = 'inset(50%)'; return; }
  const l = body.x - body.w / 2 - bleed, t = body.y - body.h / 2 - bleed, r = W - l - body.w, b = H - t - body.h;
  const inset = [t, r, b, l].map((v) => Math.max(0, v));
  content.style.clipPath = inset.every((v) => v < 1) ? '' : `inset(${inset.map((v) => `${v.toFixed(1)}px`).join(' ')} round ${body.radius.toFixed(1)}px)`;
}

/** A rim of metal round the merged bodies, `fill` inside. */
export function rim(s: LiquidSurface, bodies: LiquidBody[], thickness: number, fill: Fill, merge = 0): void {
  Object.assign(s.shape, { bodies, merge, fill, outline: thickness, bevel: Math.max(1, thickness / 2), pattern: 72 });
}
/** Metal all through. */
export function solid(s: LiquidSurface, bodies: LiquidBody[], bevel: number, merge = 0, pattern = 90): void {
  Object.assign(s.shape, { bodies, merge, bevel, pattern, outline: 0 });
}
export const disc = (x: number, y: number, r: number): LiquidBody => ({ x, y, w: 2 * r, h: 2 * r, radius: r });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const stepAll = (dt: number, springs: Spring[], eps?: number) => springs.map((s) => s.step(dt, eps)).some(Boolean);
/** A point on the edge of a rounded box, from its centre: `turn` laps clockwise from the middle of its top. */
export function onRim(w: number, h: number, radius: number, turn: number): { x: number; y: number } {
  const r = Math.max(0.01, Math.min(radius, w / 2, h / 2)), sx = w - 2 * r, sy = h - 2 * r, arc = (Math.PI * r) / 2;
  let d = (turn - Math.floor(turn)) * (2 * (sx + sy) + 4 * arc);
  const corner = (cx: number, cy: number, from: number) => ({ x: cx + r * Math.cos(from + d / r), y: cy + r * Math.sin(from + d / r) });
  if (d < sx / 2) return { x: d, y: -h / 2 };
  if ((d -= sx / 2) < arc) return corner(sx / 2, -sy / 2, -Math.PI / 2);
  if ((d -= arc) < sy) return { x: w / 2, y: -sy / 2 + d };
  if ((d -= sy) < arc) return corner(sx / 2, sy / 2, 0);
  if ((d -= arc) < sx) return { x: sx / 2 - d, y: h / 2 };
  if ((d -= sx) < arc) return corner(-sx / 2, sy / 2, Math.PI / 2);
  if ((d -= arc) < sy) return { x: -w / 2, y: sy / 2 - d };
  if ((d -= sy) < arc) return corner(-sx / 2, -sy / 2, Math.PI);
  return { x: -sx / 2 + d - arc, y: -h / 2 };
}

/** Growth of a panel out of a small drop at `seed` (canvas CSS px, without bleed), and back. */
export function useMorph(open: boolean, seed: { x: number; y: number }, radius: number, bleed: number, thickness = 1.5) {
  const p = useOnce(() => ({ w: new Spring(0, 250, 21), h: new Spring(0, 170, 19), neck: new Spring(1, 120, 17), was: false }));
  const step: LiquidStep = (dt, s) => {
    if (open && !p.was) { p.w.snap(0); p.h.snap(0); p.neck.snap(1); }
    p.was = open;
    const to = open ? 1 : 0;
    p.w.target = to; p.h.target = to;
    p.neck.target = open && p.h.value > 0.7 ? 0 : 1;
    const moving = stepAll(dt, [p.w, p.h, p.neck], 0.002);
    const W = s.width - 2 * bleed, H = s.height - 2 * bleed, gx = Math.max(0, p.w.value), gy = Math.max(0, p.h.value), n = clamp01(p.neck.value);
    const w = mix(14, W, gx), h = mix(12, H, gy);
    const bodies: LiquidBody[] = [{ x: bleed + mix(seed.x, W / 2, clamp01(gx)), y: bleed + mix(seed.y, H / 2, clamp01(gy)), w, h, radius: mix(Math.min(w, h) / 2, radius, clamp01(gy)) }];
    if (n > 0.05) bodies.push({ x: bleed + seed.x, y: bleed + seed.y, w: 46 * n, h: 14 * n, radius: 7 * n });
    clipTo(s.canvas.nextElementSibling, bodies[0], s, bleed);
    rim(s, bodies, thickness, panelFill(s.canvas.parentElement), 22 * n);
    return moving || Math.abs(p.neck.target - p.neck.value) > 0.01;
  };
  return step;
}

/** Where a held piece of metal is: its centre and size, CSS px inside its parent. */
export interface LiquidHold { x: number; y: number; w: number; h: number }

/**
 * Press and hold an option, then drag. The metal lifts under the press and follows it, and
 * letting go clicks the nearest option. A quick click works as ever. Spread `on` over the
 * positioned parent of the options and give `hold` to its `LiquidTravel`.
 * The hold of 100 ms, and a press on the chosen option lifting at once, follow the lens of
 * liquid-glass (MIT, Bilal Abdullah Gürşen).
 */
export function useHoldDrag(selector: string, vertical: boolean, wake: () => void) {
  const hold = useRef<LiquidHold | null>(null);
  const st = useOnce(() => ({ id: -1, timer: 0, quiet: false, own: false, stop: () => {} }));
  useEffect(() => () => st.stop(), [st]);
  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    const root = e.currentTarget, off = ':disabled,[aria-disabled=true]';
    const from = (e.target as Element).closest<HTMLElement>(selector);
    if (e.button !== 0 || st.id !== -1 || !from || !root.contains(from) || from.matches(off) || prefersReducedMotion()) return;
    const sx = e.clientX, sy = e.clientY;
    let moved = false;
    const mid = (o: HTMLElement) => [o.offsetLeft + o.offsetWidth / 2, o.offsetTop + o.offsetHeight / 2] as const;
    /** The option nearest a point of the screen, and where the metal sits for it: on the line of options, never past its ends. */
    const near = (x: number, y: number) => {
      const r = root.getBoundingClientRect(), px = x - r.left - root.clientLeft, py = y - r.top - root.clientTop;
      const all = [...root.querySelectorAll<HTMLElement>(selector)].filter((o) => !o.matches(off));
      let el = from, d = Number.POSITIVE_INFINITY;
      for (const o of all) {
        const [cx, cy] = mid(o), dd = vertical ? Math.abs(cy - py) + 4 * Math.abs(cx - px) : Math.abs(cx - px) + 4 * Math.abs(cy - py);
        if (dd < d) { d = dd; el = o; }
      }
      const [bx, by] = mid(el);
      const line = all.map(mid).filter(([cx, cy]) => Math.abs(vertical ? cx - bx : cy - by) < 2).map(([cx, cy]) => (vertical ? cy : cx));
      const lim = (v: number) => Math.max(Math.min(...line), Math.min(Math.max(...line), v));
      return { el, at: { x: vertical ? bx : lim(px), y: vertical ? lim(py) : by, w: el.offsetWidth, h: el.offsetHeight } };
    };
    const grab = (x: number, y: number) => { hold.current = near(x, y).at; wake(); };
    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== st.id || (!moved && Math.abs(vertical ? ev.clientY - sy : ev.clientX - sx) < 4)) return;
      moved = true;
      clearTimeout(st.timer);
      grab(ev.clientX, ev.clientY);
    };
    const up = (ev: PointerEvent) => {
      if (ev.pointerId !== st.id) return;
      st.stop();
      if (!hold.current) return;
      hold.current = null;
      wake();
      if (ev.type !== 'pointerup') return;
      // The browser's own click may land on another option or on none. It is dropped, and the nearest option is clicked instead.
      st.quiet = true;
      setTimeout(() => { st.quiet = false; });
      st.own = true;
      near(ev.clientX, ev.clientY).el.click();
      st.own = false;
    };
    st.stop = () => {
      clearTimeout(st.timer);
      st.id = -1;
      for (const k of ['pointermove', 'pointerup', 'pointercancel'] as const) removeEventListener(k, k === 'pointermove' ? move : up);
      st.stop = () => {};
    };
    st.id = e.pointerId;
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    if (from.matches('[aria-checked=true],[aria-current],[aria-selected=true]')) grab(sx, sy);
    else st.timer = window.setTimeout(() => grab(sx, sy), 100);
  };
  const onClickCapture = (e: { preventDefault: () => void; stopPropagation: () => void }) => { if (st.quiet && !st.own) { e.preventDefault(); e.stopPropagation(); } };
  return { hold, on: { onPointerDown, onClickCapture, onDragStart: (e: { preventDefault: () => void }) => e.preventDefault() } };
}

/** Tells options which of them lifted metal is over (`data-under`, and `data-held` on their parent), and grows that one's label. For `onMove` of `LiquidTravel`. */
export function underMetal(options: ReadonlyArray<HTMLElement | null>, vertical: boolean, x: number, y: number, lift: number, grow = 0.09): void {
  options[0]?.parentElement?.toggleAttribute('data-held', lift > 0.05);
  for (const b of options) {
    const l = b?.lastElementChild;
    if (!b || !(l instanceof HTMLElement)) continue;
    const far = vertical ? Math.abs(b.offsetTop + b.offsetHeight / 2 - y) / b.offsetHeight : Math.abs(b.offsetLeft + b.offsetWidth / 2 - x) / b.offsetWidth;
    const k = lift * clamp01(1.4 - 1.6 * far);
    l.style.transform = k > 0.004 ? `scale(${(1 + grow * k).toFixed(4)})` : '';
    b.toggleAttribute('data-under', lift > 0.05 && far < 0.5);
  }
}

export interface LiquidTravelProps {
  /** Element to sit behind, inside the same positioned parent. null hides it. */
  at: HTMLElement | null;
  material?: LiquidMaterialProp;
  radius?: number;
  /** Solid metal, or a rim with a faint fill. */
  solid?: boolean;
  thickness?: number;
  /** Colour inside a rim, RGBA 0..1. */
  fill?: Fill;
  /** While this holds a place the metal lifts and follows it instead of `at`. From `useHoldDrag`. */
  hold?: { readonly current: LiquidHold | null };
  /** Filled in with the surface, to wake it from an event. */
  api?: { current: LiquidSurface | null };
  /** Called on every frame it moves, with its centre and how far it is lifted, 0..1. */
  onMove?: (x: number, y: number, lift: number) => void;
}

/** A piece of metal that pulls itself from one element to the next. Put it first inside the parent. */
export function LiquidTravel({ at, material, radius = 7, solid: filled = false, thickness = 1.5, fill = [1, 1, 1, 0.07], hold, api, onMove }: LiquidTravelProps) {
  const bleed = 14;
  const p = useOnce(() => {
    const lead = () => new Spring(0, 260, 24), trail = () => new Spring(0, 95, 16);
    return { x: lead(), y: lead(), tx: trail(), ty: trail(), w: new Spring(0, 180, 21), h: new Spring(0, 180, 21), on: new Spring(0, 200, 20), lift: new Spring(0, 300, 19), shown: false, last: null as HTMLElement | null };
  });
  if (at) p.last = at;
  return (
    <Metal material={material} bleed={bleed} flowing={at !== null} api={api}
      still={at ? { inset: 'auto', left: at.offsetLeft, top: at.offsetTop, width: at.offsetWidth, height: at.offsetHeight, ...(filled ? stillSolid(radius) : stillRim(radius)) } : { display: 'none' }}
      onResize={() => { p.shown = false; }}
      step={(dt, s) => {
        const el = p.last, held = hold?.current ?? null;
        p.on.target = at ? 1 : 0;
        if (!el) { s.shape.bodies = []; return false; }
        const g = held ?? { x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2, w: el.offsetWidth, h: el.offsetHeight };
        // Held, the front keeps up with the finger. The tail still lags, so the metal stretches out behind it.
        for (const k of [p.x, p.y]) { k.stiffness = held ? 900 : 260; k.damping = held ? 48 : 24; }
        const all: Array<[Spring, number]> = [[p.x, g.x], [p.tx, g.x], [p.y, g.y], [p.ty, g.y], [p.w, g.w], [p.h, g.h]];
        for (const [k, v] of all) { if (!p.shown) k.snap(v); k.target = v; }
        p.shown = at !== null || p.on.value > 0.02;
        // It lifts while it is held, and a little on its own way across.
        p.lift.target = held ? 1 : Math.hypot(p.x.value - g.x, p.y.value - g.y) > Math.min(g.w, g.h) * 0.4 ? 0.5 : 0;
        const moving = stepAll(dt, [p.x, p.tx, p.y, p.ty, p.w, p.h, p.on, p.lift]);
        const on = clamp01(p.on.value), up = Math.max(0, p.lift.value);
        const w = p.w.value * mix(0.7, 1, on) * (1 + 0.07 * up), h = p.h.value * mix(0.4, 1, on) * (1 + 0.24 * up);
        const gap = Math.hypot(p.x.value - p.tx.value, p.y.value - p.ty.value), along = Math.abs(p.y.value - p.ty.value) > Math.abs(p.x.value - p.tx.value) ? h : w;
        const t = clamp01(gap / Math.max(1, along)), merge = Math.min(Math.min(w, h), gap), swell = (merge / 2) * (1 - 0.5 * t);
        const round = radius * (1 + 0.35 * up);
        const body = (x: number, y: number, k: number): LiquidBody => ({ x: x + bleed, y: y + bleed, w: Math.max(4, w * (1 - k * t) - swell), h: Math.max(4, h * (1 - k * 0.6 * t) - swell), radius: mix(round, Math.min(w, h) / 2, t) });
        const bodies = on < 0.03 ? [] : [body(p.x.value, p.y.value, 0.22)];
        if (gap > 0.3 && bodies.length > 0) bodies.push(body(p.tx.value, p.ty.value, 0.5));
        // A neck between the two, so a long way stretches the metal and never tears it.
        s.shape.strokes = gap > 2 && bodies.length > 0 ? [{ x1: p.x.value + bleed, y1: p.y.value + bleed, x2: p.tx.value + bleed, y2: p.ty.value + bleed, radius: Math.max(1.5, Math.min(w, h) * 0.13 * (1 - 0.4 * t)) }] : [];
        if (filled) solid(s, bodies, Math.min(9, h * 0.28) * (1 + 0.3 * up), merge);
        else rim(s, bodies, thickness * on * (1 + 0.55 * up), [fill[0], fill[1], fill[2], fill[3] * on * (1 + up)], merge);
        onMove?.(p.x.value, p.y.value, clamp01(up));
        return moving;
      }} />
  );
}

/**
 * A label that changes letter by letter, each coming out of a blur, in a box that slides to its
 * new width. `id` names what it says now: the letters play when it changes, never on the first show.
 * Text only: any other label comes in as one piece. The timing follows liquid-glass's action button.
 */
export function Words({ children, id }: { children: ReactNode; id: string }) {
  const sizer = useRef<HTMLSpanElement>(null), first = useRef<string | null>(id), [width, setWidth] = useState<number>();
  if (first.current !== id) first.current = null;
  const live = first.current === null;
  useIsoLayoutEffect(() => {
    const el = sizer.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.offsetWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <span className="lm-words" aria-hidden="true" style={{ width }}>
      <span ref={sizer}>{children}</span>
      {typeof children === 'string' && live
        ? <span key={id}>{Array.from(children, (c, i) => <span key={i} className="lm-letter" style={{ animationDelay: `${i * 12}ms` }}>{c}</span>)}</span>
        : <span key={id} className={live ? 'lm-swap' : undefined}>{children}</span>}
    </span>
  );
}

/** Keep Tab inside `root`. */
export function cycleTab(e: { key: string; shiftKey: boolean; preventDefault: () => void }, root: HTMLElement | null): void {
  if (e.key !== 'Tab' || !root) return;
  const all = [...root.querySelectorAll<HTMLElement>('a[href],button:not(:disabled),input:not(:disabled),select,textarea,[tabindex="0"]')].filter((n) => n.offsetParent !== null);
  if (all.length === 0) { e.preventDefault(); return; }
  const first = all[0], last = all[all.length - 1], now = document.activeElement;
  if (e.shiftKey && (now === first || now === root)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && now === last) { e.preventDefault(); first.focus(); }
}

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
/** The few icons the kit needs itself. */
export function Icon({ d, size = 16, draw }: { d: string; size?: number; draw?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" {...line} style={{ position: 'relative', flex: 'none' }}><path d={d} className={draw ? 'lm-draw' : undefined} /></svg>;
}
export const ICONS = {
  check: 'M3.2 8.4l3.2 3.2 6.4-7', cross: 'M4 4l8 8M12 4l-8 8', down: 'M4 6.2l4 4 4-4', right: 'M6.2 4l4 4-4 4', left: 'M9.8 4l-4 4 4 4',
  arrow: 'M3 8h10M9 4l4 4-4 4', dash: 'M4 8h8', play: 'M5 3.5v9l7-4.5z', pause: 'M5.5 3.5v9M10.5 3.5v9', dot: 'M8 7.4v1.2M7.4 8h1.2',
} as const;
