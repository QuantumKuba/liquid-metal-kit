import { forwardRef, useContext, useEffect, useImperativeHandle, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { resolveMaterial } from './materials';
import { prefersReducedMotion, renderLiquidNow } from './surface';
import { LiquidTheme, useIsoLayoutEffect, type LiquidMaterialProp } from './useLiquidSurface';
import { LIQUID_WAVES, type LiquidWaveName } from './waves';
import { clamp01, prepareWave, WavePicture, type Point, type WaveFrom, type WaveKind } from './waves/core';

export interface LiquidWaveHandle {
  /** Run the wave through once over what is showing, without changing views. */
  pulse: (from?: WaveFrom) => void;
}
export interface LiquidWaveProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The first view. */
  children: ReactNode;
  /** The view the wave leaves behind. Leave it out and the wave just passes over `children` each time `open` changes. */
  next?: ReactNode;
  /** Which view shows. Change it at any time: a running wave turns round where it is. */
  open?: boolean;
  /** How the metal moves: one of the six, or a kind of your own. */
  wave?: LiquidWaveName | WaveKind;
  /** Where it starts: an edge, a point in the view, or `press`, the last press inside it. Each wave has its own usual start. */
  from?: WaveFrom;
  material?: LiquidMaterialProp;
  /** ms for the whole run. */
  duration?: number;
  /** Multiplies the metal's thickness. 0 only bends and blurs. */
  metal?: number;
  /** Multiplies the metal the wave leaves on the edges for a while. */
  rim?: number;
  /** Hold the wave at 0..1 instead of playing it, for a drag or a scroll. */
  scrub?: number;
  onFinish?: (open: boolean) => void;
}

const AXES = { bottom: { x: 0, y: -1 }, top: { x: 0, y: 1 }, left: { x: 1, y: 0 }, right: { x: -1, y: 0 } } as const;
const STACK: CSSProperties = { gridArea: '1 / 1', minWidth: 0 };

function show(el: HTMLElement | null, on: boolean, live: boolean): void {
  if (!el) return;
  el.style.visibility = on ? '' : 'hidden';
  el.inert = !live;
}

/** Two views in one place, and liquid metal that carries one into the other. */
export const LiquidWave = forwardRef<LiquidWaveHandle, LiquidWaveProps>(function LiquidWave(
  { children, next, open = false, wave = 'tide', from, material, duration, metal, rim, scrub, onFinish, style, ...rest }, ref
) {
  const themed = useContext(LiquidTheme);
  const root = useRef<HTMLDivElement>(null), first = useRef<HTMLDivElement>(null), second = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const press = useRef<Point | null>(null);
  const kind = typeof wave === 'string' ? LIQUID_WAVES[wave] : wave;
  const paired = next !== undefined && next !== null;
  const latest = useRef({ kind, from, material: material ?? themed, duration, metal, rim, paired, onFinish });
  latest.current = { kind, from, material: material ?? themed, duration, metal, rim, paired, onFinish };
  const run = useRef<{ picture: WavePicture; k: number; frame: number; pulse: boolean } | null>(null);
  const shown = useRef(open);
  const fade = useRef<Animation | null>(null);

  const settle = (to: boolean) => {
    const r = run.current;
    if (r) { cancelAnimationFrame(r.frame); r.picture.destroy(); run.current = null; }
    fade.current?.cancel();
    fade.current = null;
    if (canvas.current) canvas.current.style.display = 'none';
    if (first.current) first.current.style.maskImage = first.current.style.webkitMaskImage = '';
    const two = latest.current.paired && to;
    show(first.current, !two, !two);
    show(second.current, two, two);
  };
  const paint = () => {
    const r = run.current, el = first.current;
    if (!r || !el) return;
    r.picture.k = r.k;
    if (!r.pulse && !r.picture.setup.kind.whole) el.style.maskImage = el.style.webkitMaskImage = r.picture.cut;
    r.picture.draw();
  };
  /** Take the pictures and put the canvas up. False where waves can't be drawn. */
  const begin = (k: number, pulse: boolean, start?: WaveFrom): boolean => {
    const el = root.current, cv = canvas.current, a = first.current, b = second.current, o = latest.current;
    if (!el || !cv || !a || !b) return false;
    const box = el.getBoundingClientRect(), width = el.offsetWidth, height = el.offsetHeight;
    if (width < 8 || height < 8) return false;
    const p = press.current ?? { x: width / 2, y: height / 2 };
    const where = start ?? o.from ?? o.kind.from;
    let at = p, axis: Point = { x: 0, y: 0 };
    if (typeof where === 'object') at = where;
    else if (where !== 'press') {
      axis = AXES[where];
      // It crosses from the edge, and can still tell where along the edge the press was.
      at = { x: axis.x > 0 ? 0 : axis.x < 0 ? width : p.x, y: axis.y > 0 ? 0 : axis.y < 0 ? height : p.y };
    }
    const picture = WavePicture.create(cv, { kind: o.kind, width, height, at, axis, material: resolveMaterial(o.material), radius: Number.parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, metal: o.metal, rim: o.rim });
    if (!picture) return false;
    picture.turn = !pulse;
    // Both views have to be visible to be drawn. This all happens within one frame.
    show(a, pulse ? !shown.current || !o.paired : true, false);
    show(b, pulse ? shown.current && o.paired : true, false);
    renderLiquidNow();
    const origin = { left: box.left, top: box.top };
    picture.shoot(0, pulse && shown.current && o.paired ? b : a, undefined, origin);
    if (!pulse) picture.shoot(1, b, undefined, origin);
    cv.style.display = 'block';
    run.current = { picture, k, frame: 0, pulse };
    return true;
  };
  const play = (to: 0 | 1, done: () => void) => {
    const r = run.current;
    if (!r) return;
    cancelAnimationFrame(r.frame);
    let last = 0;
    const tick = (now: number) => {
      // Going back is a little quicker: it has been seen.
      const speed = (to ? 1 : 1.25) / (latest.current.duration ?? r.picture.setup.kind.duration);
      if (last) r.k = clamp01(r.k + (to ? 1 : -1) * Math.min(50, now - last) * speed);
      last = now;
      if (r.k === to) { done(); return; }
      paint();
      r.frame = requestAnimationFrame(tick);
    };
    paint();
    r.frame = requestAnimationFrame(tick);
  };
  const pulse = (start?: WaveFrom) => {
    if (run.current || prefersReducedMotion() || !begin(0, true, start)) return;
    play(1, () => settle(shown.current));
  };
  useImperativeHandle(ref, () => ({ pulse }));

  const turn = (to: boolean) => {
    const o = latest.current, held = !!root.current?.contains(document.activeElement) && document.activeElement !== document.body;
    shown.current = to;
    const finish = () => {
      settle(to);
      // The view the keyboard was in is gone, so take it along.
      if (held && o.paired) {
        const view = to ? second.current : first.current;
        (view?.querySelector<HTMLElement>('[data-autofocus]') ?? view)?.focus({ preventScroll: true });
      }
      latest.current.onFinish?.(to);
    };
    if (!o.paired) { pulse(); return; }
    if (run.current?.pulse) settle(!to);
    if (run.current) { play(to ? 1 : 0, finish); return; }
    if (!prefersReducedMotion() && begin(to ? 0 : 1, false)) { play(to ? 1 : 0, finish); return; }
    settle(to);
    const view = to ? second.current : first.current, old = to ? first.current : second.current;
    if (!view?.animate || !old) { finish(); return; }
    show(old, true, false);
    fade.current = second.current?.animate([{ opacity: to ? 0 : 1 }, { opacity: to ? 1 : 0 }], { duration: 180, fill: 'both' }) ?? null;
    if (fade.current) fade.current.onfinish = finish;
  };

  const scrubbing = scrub !== undefined;
  useIsoLayoutEffect(() => {
    if (scrubbing) return;
    if (open !== shown.current) turn(open);
    else if (!run.current && !fade.current) settle(open);
  }, [open, paired, scrubbing]);
  useIsoLayoutEffect(() => {
    if (!run.current) return;
    run.current.picture.setup.material = resolveMaterial(latest.current.material);
    paint();
  }, [material ?? themed]);
  useIsoLayoutEffect(() => {
    if (scrub === undefined) return;
    const k = clamp01(scrub);
    shown.current = k >= 0.5;
    if (k === 0 || k === 1) { settle(k === 1); return; }
    if (!run.current && (prefersReducedMotion() || !begin(k, false))) { settle(k >= 0.5); return; }
    if (run.current) { cancelAnimationFrame(run.current.frame); run.current.k = k; paint(); }
  }, [scrub]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // A picture of the wrong size is worse than no wave.
    let w = el.offsetWidth, h = el.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (el.offsetWidth === w && el.offsetHeight === h) return;
      w = el.offsetWidth; h = el.offsetHeight;
      const r = run.current;
      if (r) { settle(shown.current); if (!r.pulse) latest.current.onFinish?.(shown.current); }
    });
    ro.observe(el);
    return () => { ro.disconnect(); settle(shown.current); };
  }, []);

  // Built once it is in view, so the first run starts at once.
  const metalNow = resolveMaterial(material ?? themed);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); prepareWave(kind, metalNow); } });
    io.observe(el);
    return () => io.disconnect();
  }, [kind, metalNow.look?.kind]);

  const note = (x: number, y: number) => {
    const el = root.current, box = el?.getBoundingClientRect();
    if (el && box?.width) press.current = { x: ((x - box.left) * el.offsetWidth) / box.width, y: ((y - box.top) * el.offsetHeight) / box.height };
  };
  return (
    <div
      {...rest}
      ref={root}
      style={{ position: 'relative', display: 'grid', overflow: 'hidden', isolation: 'isolate', ...style }}
      onPointerDownCapture={(e) => { note(e.clientX, e.clientY); rest.onPointerDownCapture?.(e); }}
      onClickCapture={(e) => {
        // A press from the keyboard has no place of its own: use the middle of what was pressed.
        if (e.detail === 0) { const r = (e.target as Element).getBoundingClientRect(); note(r.left + r.width / 2, r.top + r.height / 2); }
        rest.onClickCapture?.(e);
      }}
    >
      <div ref={second} tabIndex={-1} style={{ ...STACK, visibility: open && paired ? undefined : 'hidden', outline: 'none' }}>{next}</div>
      <div ref={first} tabIndex={-1} style={{ ...STACK, visibility: open && paired ? 'hidden' : undefined, outline: 'none' }}>{children}</div>
      <canvas ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'none', pointerEvents: 'none', zIndex: 1 }} />
    </div>
  );
});
