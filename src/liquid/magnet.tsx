/** Magnets: anything can lean towards the pointer, and a drop of metal raises spikes at it as ferrofluid does. */
import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { clamp01, CSS_METAL, TAU } from './components';
import { disc, Metal, mix, solid, stepAll, useOnce } from './parts';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidSurface } from './surface';
import type { LiquidMaterialProp } from './useLiquidSurface';

// ─── Magnet ──────────────────────────────────────────────────────────────

export interface LiquidMagnetProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /** How far from its edge it starts to feel the pointer, CSS px. */
  reach?: number;
  /** The most it moves, CSS px. */
  pull?: number;
  /** `pull` leans towards the pointer, `push` shies away from it. */
  pole?: 'pull' | 'push';
  disabled?: boolean;
}

/** What it holds is drawn towards the pointer as the pointer comes near, or to a finger held beside it, and swings back when it leaves. */
export function LiquidMagnet({ children, reach = 80, pull = 14, pole = 'pull', disabled, style, ...rest }: LiquidMagnetProps) {
  const root = useRef<HTMLSpanElement>(null), inner = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = root.current, body = inner.current;
    if (disabled || !el || !body) return;
    const x = new Spring(0, 170, 13), y = new Spring(0, 170, 13);
    let raf = 0, last = 0;
    const tick = (now: number) => {
      const dt = last === 0 ? 1 / 60 : Math.min(0.05, (now - last) / 1000);
      const moving = stepAll(dt, [x, y], 0.02);
      body.style.transform = x.value !== 0 || y.value !== 0 ? `translate3d(${x.value.toFixed(2)}px,${y.value.toFixed(2)}px,0)` : '';
      last = moving ? now : 0;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const aim = (tx: number, ty: number) => {
      x.target = tx; y.target = ty;
      if (raf === 0 && (tx !== x.value || ty !== y.value)) raf = requestAnimationFrame(tick);
    };
    /** Where a point is from the middle of it, half its size, and how far the point is from its edge. */
    const from = (at: { clientX: number; clientY: number }) => {
      const r = el.getBoundingClientRect(), w = r.width / 2, h = r.height / 2, dx = at.clientX - r.left - w, dy = at.clientY - r.top - h;
      return { dx, dy, w, h, away: Math.hypot(Math.max(0, Math.abs(dx) - w), Math.max(0, Math.abs(dy) - h)) };
    };
    const feel = (e: { clientX: number; clientY: number }) => {
      if (prefersReducedMotion()) return;
      const { dx, dy, w, h, away } = from(e);
      // Strongest at its edge. Over its middle there is nowhere to lean, and far away nothing to feel.
      const k = clamp01(1 - away / reach) * (pole === 'push' ? -pull : pull), lean = (d: number, half: number) => Math.max(-1, Math.min(1, (d / (half + reach)) * 1.8));
      aim(k * lean(dx, w), k * lean(dy, h));
    };
    const point = (e: PointerEvent) => { if (e.pointerType !== 'touch') feel(e); };
    // A finger is followed by its touch events: they go on while the page scrolls under it, and pointer events do not.
    // The browser takes a moving finger for a scroll, or for a swipe to the page before. One that sets off slowly or
    // sideways belongs to the magnet. A flick up or down still scrolls.
    let grip: { x: number; y: number; t: number; beside: boolean; mine?: boolean } | null = null;
    const lose = () => { if (grip) aim(0, 0); grip = null; };
    const touch = (e: TouchEvent) => {
      const t = e.touches[0], { away } = from(t);
      lose();
      if (e.touches.length !== 1 || away >= reach || prefersReducedMotion()) return;
      grip = { x: t.clientX, y: t.clientY, t: e.timeStamp, beside: away > 0 };
      feel(t);
    };
    const hold = (e: TouchEvent) => {
      if (!grip || e.touches.length !== 1) return;
      feel(e.touches[0]);
      if (!e.cancelable) return;
      const dx = Math.abs(e.touches[0].clientX - grip.x), dy = Math.abs(e.touches[0].clientY - grip.y);
      if (grip.mine === undefined && Math.max(dx, dy) > 3) grip.mine = dx > dy || e.timeStamp - grip.t > 150;
      if (grip.mine) e.preventDefault();
    };
    // A finger held beside it would start to select text, which lets go of the magnet. On it, a link keeps its own menu.
    const select = (e: Event) => { if (grip?.beside) e.preventDefault(); };
    // Scrolling has to wait for a listener that may stop it, so it sits on no more of the page than the reach needs.
    // shortcut: only the height is measured, so in a column narrower than the reach a finger beside the column is not felt. Measure the width too if that is ever a layout.
    const own = el.getBoundingClientRect();
    let zone: HTMLElement = el;
    for (let r = own; zone.parentElement && (r.top > own.top - reach || r.bottom < own.bottom + reach); r = zone.getBoundingClientRect()) zone = zone.parentElement;
    const off = new AbortController(), on = { passive: true, signal: off.signal };
    document.addEventListener('pointermove', point, on);
    zone.addEventListener('touchstart', touch, on);
    zone.addEventListener('touchmove', hold, { passive: false, signal: off.signal });
    zone.addEventListener('contextmenu', select, { signal: off.signal });
    zone.addEventListener('selectstart', select, { signal: off.signal });
    for (const end of ['touchend', 'touchcancel']) zone.addEventListener(end, lose, on);
    return () => { off.abort(); cancelAnimationFrame(raf); body.style.transform = ''; };
  }, [disabled, reach, pull, pole]);
  return (
    <span {...rest} ref={root} style={{ display: 'inline-block', ...style }}>
      <span ref={inner} style={{ display: 'inline-block', willChange: 'transform' }}>{children}</span>
    </span>
  );
}

// ─── Ferrofluid ──────────────────────────────────────────────────────────

export interface LiquidFerrofluidProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Width of the resting drop, as a share of the shorter side of its box, 0..1. */
  size?: number;
  /** Spikes it can raise, 3..11. */
  spikes?: number;
  /** Where the magnet is, as shares of the box from its top left. Left out, the pointer is the magnet, and while there is none one wanders round the drop. */
  magnet?: { x: number; y: number };
  /** How strongly it answers the magnet, 0..1. */
  strength?: number;
  flowing?: boolean;
  material?: LiquidMaterialProp;
}

/** A drop of metal that answers a magnet as ferrofluid does: it leans towards it and raises a crown of spikes at it. */
export function LiquidFerrofluid({ size = 0.36, spikes = 9, magnet, strength = 1, flowing = true, material, style, ...rest }: LiquidFerrofluidProps) {
  const api = useRef<LiquidSurface | null>(null), n = Math.max(3, Math.min(11, Math.round(spikes)));
  const sim = useOnce(() => ({
    t: 0, pointer: null as { x: number; y: number } | null, x: new Spring(0, 120, 12), y: new Spring(0, 120, 12), field: new Spring(0, 90, 13),
    // No two spikes answer alike, so the crown never moves as one piece.
    len: Array.from({ length: 11 }, (_, i) => new Spring(0, 130 + ((i * 47) % 90), 8 + (i % 3) * 2)),
  }));
  const point = (e: { clientX: number; clientY: number; currentTarget: Element }) => {
    const r = e.currentTarget.getBoundingClientRect();
    sim.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    api.current?.wake();
  };
  return (
    <div {...rest} style={{ position: 'relative', overflow: 'hidden', touchAction: 'none', ...style }}
      onPointerDown={(e) => { rest.onPointerDown?.(e); point(e); }} onPointerMove={(e) => { rest.onPointerMove?.(e); point(e); }}
      onPointerLeave={(e) => { rest.onPointerLeave?.(e); sim.pointer = null; api.current?.wake(); }}>
      <Metal api={api} material={material} flowing={flowing} still={{ inset: 'auto', left: '50%', top: '50%', width: '36%', aspectRatio: '1', transform: 'translate(-50%,-50%)', borderRadius: '50%', background: CSS_METAL }}
        step={(dt, s) => {
          const W = s.width, H = s.height, side = Math.min(W, H), R = (size * side) / 2, alive = flowing && !prefersReducedMotion();
          if (alive) sim.t += dt;
          const m = magnet ? { x: magnet.x * W, y: magnet.y * H } : sim.pointer ?? (alive ? { x: W / 2 + Math.cos(sim.t * 0.7) * R * 2.1, y: H / 2 + Math.sin(sim.t * 0.9) * R * 1.7 } : null);
          let pull = 0, towards = 0, over = 0, dx = 0, dy = 0;
          if (m) {
            dx = m.x - W / 2; dy = m.y - H / 2;
            const d = Math.hypot(dx, dy) || 1;
            pull = strength * clamp01(1 - (d - R) / (side * 0.55));
            towards = Math.atan2(dy, dx);
            // Right over the drop the field comes from above, and it bristles all round.
            over = clamp01(1 - d / (R * 0.9));
            const lean = (Math.min(d, R * 0.4) * pull) / d;
            dx *= lean; dy *= lean;
          }
          sim.x.target = m ? dx : 0; sim.y.target = m ? dy : 0; sim.field.target = pull;
          const x = W / 2 + sim.x.value, y = H / 2 + sim.y.value;
          let moving = stepAll(dt, [sim.x, sim.y, sim.field], 0.002);
          // The drop gives up some of its metal to the spikes.
          const spikes: LiquidSurface['shape']['strokes'] = [];
          for (let i = 0; i < n; i++) {
            let a = (i / n) * TAU + sim.t * 0.12;
            const off = Math.atan2(Math.sin(towards - a), Math.cos(towards - a)), facing = Math.max(0, Math.cos(off));
            const k = sim.len[i];
            k.target = pull * mix(facing * facing, 0.62, over);
            if (k.step(dt, 0.002)) moving = true;
            const L = Math.max(0, k.value) * R * 1.25;
            if (L < R * 0.03) continue;
            // Spikes bend a little towards the magnet. Each is a cone: broad where it leaves the drop, a point at its end.
            a += off * 0.3 * facing * (1 - over);
            const ux = Math.cos(a), uy = Math.sin(a), wide = R * 0.24 * Math.min(1, L / (R * 0.35));
            spikes.push({ x1: x + ux * R * 0.62, y1: y + uy * R * 0.62, x2: x + ux * (R * 0.9 + L), y2: y + uy * (R * 0.9 + L), radius: wide, taper: R * 0.025 });
          }
          s.shape.strokes = spikes;
          solid(s, [disc(x, y, R * (1 - 0.14 * clamp01(sim.field.value)))], R * 0.5, R * 0.2, R * 2.2);
          return moving || (alive && m !== null);
        }} />
    </div>
  );
}
