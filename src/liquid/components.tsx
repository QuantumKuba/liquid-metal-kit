import {
  useCallback, useEffect, useRef,
  type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type ReactNode,
} from 'react';
import { buildSdf } from './sdf';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidSurface } from './surface';
import { useLiquidSurface, type LiquidMaterialProp } from './useLiquidSurface';

export const TAU = Math.PI * 2;
export const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
/** Still metal for browsers without WebGL2. */
export const CSS_METAL = 'linear-gradient(115deg,#f4f5f7 0%,#8b8f97 22%,#e6e8ec 38%,#5d6168 58%,#c9ccd2 78%,#7c8088 100%)';

export const canvasStyle = (bleed: number): CSSProperties => ({
  position: 'absolute', left: -bleed, top: -bleed,
  width: `calc(100% + ${2 * bleed}px)`, height: `calc(100% + ${2 * bleed}px)`, pointerEvents: 'none',
});
/** Ring-shaped CSS mask for the fallback. */
export const ringMask = (t: number): CSSProperties => ({
  padding: t, WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor',
  mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
});

// ─── Ring ────────────────────────────────────────────────────────────────

export interface LiquidRingProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** true flows; false slows to rest over about a second, then uses no frames. */
  flowing?: boolean;
  material?: LiquidMaterialProp;
  thickness?: number;
  /** Corner radius, CSS px. Use a large number for a pill or circle. */
  radius?: number;
  /** The rim yields to the pointer and springs back. */
  interactive?: boolean;
}

/** A metal rim around anything: a card, a field, an avatar. */
export function LiquidRing({ children, flowing = true, material, thickness = 1.5, radius = 8, interactive = true, style, ...rest }: LiquidRingProps) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const bleed = 14;
  const dent = useRef({ x: 0, y: 0, dx: new Spring(0, 260, 13), dy: new Spring(0, 260, 13) }).current;
  const { surface, fallback } = useLiquidSurface(host, canvas, {
    material, flowing, bleed,
    step: (dt, s) => {
      const w = s.width - 2 * bleed, h = s.height - 2 * bleed;
      s.shape.bodies = [{ x: s.width / 2, y: s.height / 2, w, h, radius }];
      s.shape.outline = thickness;
      s.shape.bevel = Math.max(1, thickness / 2);
      s.shape.pattern = Math.max(56, Math.min(w, h) * 0.9);
      const a = dent.dx.step(dt), b = dent.dy.step(dt);
      s.shape.dent = { x: dent.x, y: dent.y, dx: dent.dx.value, dy: dent.dy.value, size: 16 };
      return a || b;
    },
  });
  useEffect(() => {
    const el = host.current;
    if (!interactive || !el) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || prefersReducedMotion()) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      // Signed distance to the box edge, and the edge's outward normal there.
      const qx = Math.abs(x - r.width / 2) - r.width / 2, qy = Math.abs(y - r.height / 2) - r.height / 2;
      const d = Math.max(qx, qy) > 0 ? Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) : Math.max(qx, qy);
      const near = Math.max(0, 1 - Math.abs(d) / 26);
      const nx = qx > qy ? Math.sign(x - r.width / 2) : 0, ny = qx > qy ? 0 : Math.sign(y - r.height / 2);
      if (near === 0 && dent.dx.target === 0 && dent.dy.target === 0) return;
      if (near > 0) { dent.x = x + bleed; dent.y = y + bleed; }
      // The rim leans towards the pointer: out when it is outside, in when inside.
      const pull = near * Math.max(-7, Math.min(7, d * 0.6));
      dent.dx.target = nx * pull; dent.dy.target = ny * pull;
      surface.current?.wake();
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => { document.removeEventListener('pointermove', move); dent.dx.target = 0; dent.dy.target = 0; };
  }, [interactive, dent, surface]);
  return (
    <div {...rest} ref={host} style={{ position: 'relative', borderRadius: radius, ...style }}>
      {children}
      {fallback
        ? <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: radius, background: CSS_METAL, pointerEvents: 'none', ...ringMask(thickness) }} />
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(bleed)} />}
    </div>
  );
}

// ─── Progress ring ───────────────────────────────────────────────────────

export interface LiquidProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** 0..1, or null while the total is unknown. */
  value: number | null;
  size?: number;
  thickness?: number;
  material?: LiquidMaterialProp;
  /** Colour of the unfilled track. */
  track?: string;
  /** Accessible name. */
  label: string;
  children?: ReactNode;
}

/** Circular progress. A bead of metal leads the arc, then the ring closes and settles. */
export function LiquidProgress({ value, size = 64, thickness = 5, material, track = 'rgba(128,132,140,.22)', label, children, style, ...rest }: LiquidProgressProps) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const bleed = Math.ceil(thickness);
  const p = useRef({ sweep: new Spring(clamp01(value ?? 0), 70, 11), bead: new Spring(0, 160, 13), spin: 0 }).current;
  const done = value !== null && value >= 1;
  const { fallback } = useLiquidSurface(host, canvas, {
    material, bleed, flowing: !done,
    step: (dt, s) => {
      const unknown = value === null;
      const still = prefersReducedMotion();
      if (unknown && !still) p.spin += dt * 3.4;
      else if (p.spin !== 0) {
        // Finish the current turn so the arc starts from the top again.
        p.spin %= TAU;
        p.spin = still ? 0 : p.spin + dt * 7;
        if (p.spin >= TAU) p.spin = 0;
      }
      p.sweep.target = unknown ? 0.3 + (still ? 0 : 0.12 * Math.sin(p.spin * 0.9)) : clamp01(value);
      const a = p.sweep.step(dt, 0.0005);
      const speed = Math.min(1, Math.abs(p.sweep.velocity) * 1.6);
      p.bead.target = done || p.sweep.value < 0.002 ? 0 : 1 + speed * 0.35;
      const b = p.bead.step(dt, 0.004);
      const R = (s.width - 2 * bleed - thickness) / 2;
      const sweep = clamp01(p.sweep.value) * TAU;
      s.shape.arc = { radius: R, thickness, start: p.spin, sweep: sweep > TAU - 0.002 ? TAU : sweep };
      const at = p.spin + sweep, r = thickness * 0.78 * Math.max(0, p.bead.value);
      s.shape.bodies = r > 0.3 ? [{ x: s.width / 2 + R * Math.sin(at), y: s.height / 2 - R * Math.cos(at), w: 2 * r, h: 2 * r, radius: r }] : [];
      s.shape.merge = thickness * 1.6;
      s.shape.bevel = thickness * 0.5;
      s.shape.pattern = size * 0.75;
      return a || b || unknown || p.spin !== 0;
    },
  });
  const pct = value === null ? undefined : Math.round(clamp01(value) * 100);
  return (
    <div {...rest} ref={host} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
      style={{ position: 'relative', width: size, height: size, flex: 'none', display: 'grid', placeItems: 'center', ...style }}>
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: '50%', boxShadow: `inset 0 0 0 ${thickness}px ${track}` }} />
      {fallback
        ? <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `conic-gradient(#d5d8dd ${pct ?? 30}%, transparent 0)`, ...ringMask(thickness) }} />
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(bleed)} />}
      {children !== undefined && <span style={{ position: 'relative' }}>{children}</span>}
    </div>
  );
}

// ─── Progress bar ────────────────────────────────────────────────────────

export interface LiquidBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** 0..1 */
  value: number;
  height?: number;
  material?: LiquidMaterialProp;
  track?: string;
  label: string;
}

/** Linear progress. Jumps throw a droplet ahead that the bar then swallows. */
export function LiquidBar({ value, height = 8, material, track = 'rgba(128,132,140,.22)', label, style, ...rest }: LiquidBarProps) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const bleed = Math.ceil(height * 0.75);
  const v = clamp01(value);
  const p = useRef({ body: new Spring(v, 26, 9.5), drop: new Spring(v, 90, 13) }).current;
  const { fallback } = useLiquidSurface(host, canvas, {
    material, bleed, flowing: v < 1,
    step: (dt, s) => {
      p.body.target = v; p.drop.target = v;
      const a = p.body.step(dt, 0.0005), b = p.drop.step(dt, 0.0005);
      const W = s.width - 2 * bleed, cy = s.height / 2;
      const end = clamp01(p.body.value) * W;
      const lead = Math.min(W - height / 2, Math.max(height / 2, clamp01(p.drop.value) * W - height / 2));
      const gap = clamp01(Math.abs(p.drop.value - p.body.value) * 14);
      const r = height * (0.5 + 0.12 * gap);
      s.shape.bodies = end < 0.5 && lead <= height / 2 ? [] : [
        { x: bleed + end / 2, y: cy, w: Math.max(height, end), h: height, radius: height / 2 },
        { x: bleed + lead, y: cy, w: 2 * r, h: 2 * r, radius: r },
      ];
      if (s.shape.bodies.length > 0) s.shape.bodies[0].x = bleed + Math.max(height, end) / 2;
      s.shape.merge = height * 1.8 * gap;
      s.shape.bevel = height * 0.5;
      s.shape.pattern = 72;
      return a || b;
    },
  });
  return (
    <div {...rest} ref={host} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v * 100)}
      style={{ position: 'relative', height, borderRadius: height, background: track, ...style }}>
      {fallback
        ? <span aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${v * 100}%`, borderRadius: height, background: CSS_METAL }} />
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(bleed)} />}
    </div>
  );
}

// ─── Switch ──────────────────────────────────────────────────────────────

export interface LiquidSwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  /** `drop` is a knob that stretches as it crosses. `bead` is loose metal in a metal rim: it pours across, splashes against the far end and wobbles to rest. */
  variant?: 'drop' | 'bead';
  /** Height in CSS px; width follows. */
  size?: number;
  material?: LiquidMaterialProp;
}

type Knob = { lead: Spring; trail: Spring; last: Spring; wobble: Spring; side: number };
/** Loose metal in a rim. Its front runs ahead, the rest pours after it through a neck, and one bead is left behind and catches up. */
function pour(p: Knob, at: number, dt: number, s: LiquidSurface, W: number, H: number): boolean {
  const cx = s.width / 2, cy = s.height / 2, r = H * 0.33, travel = W - H, X = (n: number) => cx + (n - 0.5) * travel;
  const before = p.lead.value;
  p.lead.target = p.trail.target = p.last.target = at;
  let moving = [p.lead, p.trail, p.last].map((k) => k.step(dt, 0.001)).some(Boolean);
  // It hits the end of the track once each way, and the blow rings on in its shape.
  if (p.side !== at && Math.abs(at - p.lead.value) < 0.04) { p.side = at; p.wobble.velocity += Math.min(9, Math.abs(p.lead.value - before) / Math.max(dt, 1e-3)) * 3.2; }
  if (p.wobble.step(dt, 0.004)) moving = true;
  const gap = clamp01(Math.abs(p.lead.value - p.trail.value)), left = clamp01(Math.abs(p.trail.value - p.last.value) * 2.4), squash = Math.max(-0.2, Math.min(0.24, p.wobble.value));
  // The metal is shared out, never made: what the front and the last bead hold, the rest gives up.
  const small = r * 0.4 * left, front = r * Math.sqrt(1 - 0.42 * gap), rest = r * Math.sqrt(Math.max(0.05, 1 - 0.58 * gap - (small / r) ** 2));
  const merge = r * 0.75 * Math.min(1, gap * 4 + left), swell = (merge / 4) * (1 - gap), stop = (n: number) => Math.max(-0.05, Math.min(1.05, n));
  const blob = (n: number, size: number, sx: number, sy: number) => ({ x: X(stop(n)), y: cy, w: 2 * size * sx, h: 2 * size * sy, radius: size * Math.min(sx, sy) });
  s.shape.bodies = [blob(p.lead.value, Math.max(1, front - swell), 1 - squash + 0.16 * gap, 1 + squash * 0.8 - 0.1 * gap)];
  if (gap > 0.01) s.shape.bodies.push(blob(p.trail.value, Math.max(1, rest - swell), 1 + 0.3 * gap, 1 - 0.2 * gap));
  if (small > 0.6) s.shape.bodies.push(blob(p.last.value, small, 1, 1));
  s.shape.strokes = gap > 0.08 ? [{ x1: X(stop(p.lead.value)), y1: cy, x2: X(stop(p.trail.value)), y2: cy, radius: r * 0.42 * (1 - 0.6 * gap), taper: r * 0.3 * (1 - 0.6 * gap) }] : [];
  // The rim feels it pass.
  s.shape.frame = { x: cx, y: cy, w: W, h: H, radius: H / 2, thickness: 1.5 };
  s.shape.swell = { x: X(stop(p.lead.value)), height: H * 0.05 * clamp01(gap * 2 + Math.abs(p.wobble.value) * 2.5), spread: H * 0.3 };
  s.shape.merge = merge; s.shape.bevel = r * 0.95; s.shape.pattern = H * (s.material.look ? 0.72 : 1.15); // one patch of an effect must not cover the bead, and metal turns to stripes any finer
  return moving;
}

/** On/off. The knob is a drop of metal that stretches as it crosses. */
export function LiquidSwitch({ checked, onChange, label, variant = 'drop', size = 26, material, style, ...rest }: LiquidSwitchProps) {
  const host = useRef<HTMLButtonElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const bead = variant === 'bead', bleed = 4, width = Math.round(size * (bead ? 2 : 1.75));
  const at = checked ? 1 : 0;
  const p = useRef<Knob>({ lead: new Spring(at, 260, 20), trail: new Spring(at, bead ? 62 : 85, bead ? 12 : 13), last: new Spring(at, 17, 7), wobble: new Spring(0, 460, 8), side: at }).current;
  const { fallback } = useLiquidSurface(host, canvas, {
    material, bleed, flowing: checked,
    step: (dt, s) => {
      if (bead) return pour(p, at, dt, s, width, size);
      Object.assign(s.shape, { strokes: [], frame: null, swell: null });
      p.lead.target = at; p.trail.target = at;
      const a = p.lead.step(dt, 0.001), b = p.trail.step(dt, 0.001);
      const pad = 3, r = size / 2 - pad, travel = width - size;
      const X = (n: number) => bleed + size / 2 + Math.max(-0.06, Math.min(1.06, n)) * travel;
      const gap = clamp01(Math.abs(p.lead.value - p.trail.value));
      // Merging swells overlapping bodies by up to merge / 4; take that back so the knob stays in its track.
      const merge = r * 1.3 * Math.min(1, gap * 3), swell = (merge / 4) * (1 - gap);
      const lr = r * (1 - 0.1 * gap) - swell, tr = r * (1 - 0.5 * gap) - swell, y = s.height / 2;
      s.shape.bodies = [
        { x: X(p.lead.value), y, w: 2 * lr, h: 2 * lr, radius: lr },
        { x: X(p.trail.value), y, w: 2 * tr, h: 2 * tr, radius: tr },
      ];
      s.shape.merge = merge;
      s.shape.bevel = r * 0.9;
      s.shape.pattern = size * 1.3;
      return a || b;
    },
  });
  return (
    <button {...rest} ref={host} type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      style={{ position: 'relative', width, height: size, flex: 'none', padding: 0, border: 0, borderRadius: size, cursor: 'pointer', touchAction: 'manipulation', WebkitTapHighlightColor: 'transparent',
        background: checked ? 'rgba(148,153,163,.42)' : 'rgba(128,132,140,.22)', transition: 'background .25s', ...style }}>
      {fallback
        ? <span aria-hidden="true" style={{ position: 'absolute', top: 3, left: checked ? width - size + 3 : 3, width: size - 6, height: size - 6, borderRadius: '50%', background: CSS_METAL }} />
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(bleed)} />}
    </button>
  );
}

// ─── Drops ───────────────────────────────────────────────────────────────

export interface LiquidDropsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Number of drops, 1..9. */
  count?: number;
  /** true keeps them roaming; false gathers them into one drop that rests. */
  active?: boolean;
  material?: LiquidMaterialProp;
  /** Drops answer the pointer and scatter on press. */
  interactive?: boolean;
  /** The pointer as a magnet: `pull` draws the drops to it, `push` drives them off. */
  magnet?: 'pull' | 'push';
}

/** Loose drops of metal that wander, join and split. For empty and waiting states. */
export function LiquidDrops({ count = 6, active = true, material, interactive = true, magnet = 'pull', style, ...rest }: LiquidDropsProps) {
  const host = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const n = Math.max(1, Math.min(9, Math.round(count)));
  const sim = useRef({ t: 0, drops: [] as Array<{ x: number; y: number; vx: number; vy: number }>, pointer: null as { x: number; y: number } | null }).current;
  const { surface, fallback } = useLiquidSurface(host, canvas, {
    material, flowing: active,
    step: (dt, s) => {
      const W = s.width, H = s.height, base = Math.min(W, H) * 0.15;
      const radius = (i: number) => base * (1 - 0.075 * i);
      while (sim.drops.length < n) {
        const a = sim.drops.length * 2.4;
        sim.drops.push({ x: W / 2 + Math.cos(a) * base * 1.6, y: H / 2 + Math.sin(a) * base * 1.2, vx: 0, vy: 0 });
      }
      sim.drops.length = n;
      const still = prefersReducedMotion();
      if (active && !still) sim.t += dt;
      let energy = 0;
      const steps = Math.max(1, Math.ceil(dt / 0.008)), h = dt / steps;
      for (let k = 0; k < steps; k++) {
        sim.drops.forEach((d, i) => {
          const a = sim.t * (0.55 + 0.09 * i) + i * 2.4, reach = active ? 1 : 0;
          let tx = W / 2 + reach * Math.cos(a) * W * (0.13 + 0.028 * i);
          let ty = H / 2 + reach * Math.sin(a * 1.17 + i) * H * (0.13 + 0.018 * i);
          if (sim.pointer && !still && magnet === 'pull') {
            const pull = 0.75 - 0.05 * i;
            tx += (sim.pointer.x - tx) * pull; ty += (sim.pointer.y - ty) * pull;
          }
          let fx = (tx - d.x) * 26, fy = (ty - d.y) * 26;
          if (sim.pointer && !still && magnet === 'push') {
            // The like pole: the nearer the pointer, the harder a drop is driven off.
            const dx = d.x - sim.pointer.x, dy = d.y - sim.pointer.y, l = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - l / (Math.min(W, H) * 0.7)) * 5200;
            fx += (dx / l) * f; fy += (dy / l) * f;
          }
          if (active) sim.drops.forEach((o, j) => {
            if (j === i) return;
            // Soft contact: drops overlap enough to join but never stack.
            const dx = d.x - o.x, dy = d.y - o.y, l = Math.hypot(dx, dy) || 1, room = (radius(i) + radius(j)) * 0.95 - l;
            if (room > 0) { fx += (dx / l) * room * 60; fy += (dy / l) * room * 60; }
          });
          d.vx += (fx - d.vx * 5.5) * h; d.vy += (fy - d.vy * 5.5) * h;
        });
        for (const d of sim.drops) { d.x += d.vx * h; d.y += d.vy * h; }
      }
      s.shape.bodies = sim.drops.map((d, i) => {
        energy += Math.abs(d.vx) + Math.abs(d.vy);
        const r = radius(i);
        return { x: Math.max(r, Math.min(W - r, d.x)), y: Math.max(r, Math.min(H - r, d.y)), w: 2 * r, h: 2 * r, radius: r };
      });
      s.shape.merge = base * 1.5;
      s.shape.bevel = radius(n - 1);
      s.shape.pattern = Math.min(W, H) * 0.62;
      return (active && !still) || energy > n * 0.4;
    },
  });
  const at = useCallback((e: { clientX: number; clientY: number }) => {
    const r = host.current?.getBoundingClientRect();
    return r ? { x: e.clientX - r.left, y: e.clientY - r.top } : null;
  }, []);
  const handlers: HTMLAttributes<HTMLDivElement> = interactive ? {
    onPointerMove: (e) => { sim.pointer = at(e); surface.current?.wake(); },
    onPointerLeave: () => { sim.pointer = null; surface.current?.wake(); },
    onPointerDown: (e) => {
      const c = at(e);
      if (!c || prefersReducedMotion()) return;
      sim.pointer = null;
      sim.drops.forEach((d, i) => {
        const dx = d.x - c.x, dy = d.y - c.y, l = Math.hypot(dx, dy);
        const a = l < 4 ? i * 2.4 : Math.atan2(dy, dx);
        d.vx += Math.cos(a) * 620; d.vy += Math.sin(a) * 620;
      });
      surface.current?.wake();
    },
  } : {};
  return (
    <div {...handlers} {...rest} ref={host} style={{ position: 'relative', overflow: 'hidden', touchAction: interactive ? 'pan-y' : undefined, ...style }}>
      {fallback
        ? <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '50%', width: 48, height: 48, margin: -24, borderRadius: '50%', background: CSS_METAL }} />
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(0)} />}
    </div>
  );
}

// ─── Mark ────────────────────────────────────────────────────────────────

export interface LiquidMarkProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** SVG path data. */
  path: string;
  /** Width and height of the path's coordinate space. */
  viewBox: readonly [number, number];
  /** Rendered height, CSS px; width follows the viewBox. */
  size?: number;
  material?: LiquidMaterialProp;
  flowing?: boolean;
  /** Accessible name. Leave out when decorative. */
  label?: string;
}

/** Any SVG path cast in metal: a logo, an icon. The surface swells under the pointer. */
export function LiquidMark({ path, viewBox, size = 48, material, flowing = true, label, style, ...rest }: LiquidMarkProps) {
  const host = useRef<HTMLSpanElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [vw, vh] = viewBox, scale = size / vh, width = vw * scale, bleed = Math.ceil(size * 0.12);
  const push = useRef({ x: 0, y: 0, dx: new Spring(0, 150, 10), dy: new Spring(0, 150, 10), px: 0, py: 0 }).current;
  const cast = (s: LiquidSurface) => {
    s.shape.sdf = buildSdf(s.width, s.height, (ctx) => {
      ctx.translate(bleed, bleed);
      ctx.scale(scale, scale);
      ctx.fill(new Path2D(path), 'evenodd');
    });
  };
  const { surface, fallback } = useLiquidSurface(host, canvas, {
    material, flowing, bleed, onResize: cast,
    step: (dt, s) => {
      s.shape.bevel = size * 0.09;
      s.shape.pattern = size * 0.8;
      // The push comes from pointer speed, so it fades once the pointer stops.
      for (const k of [push.dx, push.dy]) k.target = Math.abs(k.target) < 0.05 ? 0 : k.target * Math.exp(-dt * 7);
      const a = push.dx.step(dt), b = push.dy.step(dt);
      s.shape.dent = { x: push.x, y: push.y, dx: push.dx.value, dy: push.dy.value, size: size * 0.2 };
      return a || b;
    },
  });
  // biome-ignore lint/correctness/useExhaustiveDependencies: recast only when the outline changes
  useEffect(() => { if (surface.current) { cast(surface.current); surface.current.wake(); } }, [path]);
  return (
    <span {...rest} ref={host} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      onPointerEnter={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        push.px = e.clientX - r.left + bleed; push.py = e.clientY - r.top + bleed;
      }}
      onPointerMove={(e) => {
        if (prefersReducedMotion()) return;
        const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left + bleed, y = e.clientY - r.top + bleed;
        const lim = size * 0.09, c = (v: number) => Math.max(-lim, Math.min(lim, v));
        push.dx.target = c((x - push.px) * 1.6); push.dy.target = c((y - push.py) * 1.6);
        push.px = push.x = x; push.py = push.y = y;
        surface.current?.wake();
      }}
      onPointerLeave={() => { push.dx.target = 0; push.dy.target = 0; surface.current?.wake(); }}
      style={{ position: 'relative', display: 'inline-block', width, height: size, flex: 'none', ...style }}>
      {fallback
        ? <svg aria-hidden="true" width={width} height={size} viewBox={`0 0 ${vw} ${vh}`}><path d={path} fill="#c9ccd2" fillRule="evenodd" /></svg>
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(bleed)} />}
    </span>
  );
}
