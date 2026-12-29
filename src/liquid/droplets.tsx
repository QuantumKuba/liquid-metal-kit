/** Droplets: metal that drips off an element, splashes out of a press, or trails the pointer. */
import { useEffect, useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { clamp01, TAU } from './components';
import { Metal, solid, stillRim, useOnce } from './parts';
import { MAX_BODIES } from './shader';
import { prefersReducedMotion, type LiquidSurface } from './surface';
import type { LiquidMaterialProp } from './useLiquidSurface';

const HIDDEN = { display: 'none' } as const;

// ─── Drip ────────────────────────────────────────────────────────────────

export interface LiquidDripProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Drops that let go each second, roughly. 0 lets none form. */
  rate?: number;
  /** How far a drop falls before it is gone, CSS px. */
  fall?: number;
  /** Width of a drop, CSS px. */
  drop?: number;
  /** Thickness of the rim the drops hang from. With 0 there is no rim, and the drops come out from under what it holds. */
  thickness?: number;
  radius?: number;
  /** false lets the last drops fall, then rests. */
  active?: boolean;
  material?: LiquidMaterialProp;
}

/** Wet metal around anything: drops swell along its lower edge, let go and fall. */
export function LiquidDrip({ children, rate = 0.7, fall = 72, drop = 12, thickness = 1.5, radius = 12, active = true, material, style, ...rest }: LiquidDripProps) {
  const bleed = Math.ceil(fall + drop);
  const sim = useOnce(() => ({ next: 0.3, drops: [] as Array<{ x: number; y: number; r: number; v: number; age: number; size: number }> }));
  return (
    <div {...rest} style={{ position: 'relative', borderRadius: radius, ...style }}>
      <span aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: thickness > 0 ? 1 : undefined, pointerEvents: 'none', borderRadius: 'inherit' }}>
        <Metal material={material} bleed={bleed} flowing={active} still={thickness > 0 ? stillRim(radius, thickness) : HIDDEN}
          step={(dt, s) => {
            const W = s.width - 2 * bleed, H = s.height - 2 * bleed, bottom = bleed + H, makes = active && rate > 0 && !prefersReducedMotion();
            sim.next -= dt;
            if (makes && sim.next <= 0 && sim.drops.length < 10) {
              sim.next = (0.55 + Math.random() * 0.9) / rate;
              const size = drop * (0.7 + Math.random() * 0.5), edge = Math.min(W / 2, radius + size);
              sim.drops.push({ x: bleed + edge + Math.random() * Math.max(0, W - 2 * edge), y: bottom, r: 0, v: 0, age: 0, size });
            }
            const necks: LiquidSurface['shape']['strokes'] = [];
            for (const d of sim.drops) {
              d.age += dt;
              const R = d.size / 2, swell = clamp01(d.age / 1), sag = clamp01((d.age - 1) / 0.65);
              if (sag < 1) {
                // It swells under the edge, then sags on a neck that thins until it cannot hold.
                const e = swell * swell * (3 - 2 * swell);
                d.r = R * e;
                d.y = bottom + R * 0.2 * e + R * 2.3 * sag * sag;
                if (sag > 0 && necks.length < 4) necks.push({ x1: d.x, y1: bottom, x2: d.x, y2: d.y - d.r * 0.4, radius: R * (0.7 - 0.4 * sag), taper: R * (0.5 - 0.42 * sag) });
              } else {
                d.v += 620 * dt;
                d.y += d.v * dt;
                // The neck it tore from springs back into the edge.
                const back = clamp01((d.age - 1.65) / 0.16);
                if (back < 1 && necks.length < 4) necks.push({ x1: d.x, y1: bottom, x2: d.x, y2: bottom + R * 1.6 * (1 - back), radius: R * 0.3 * (1 - back), taper: 0.3 });
                if (d.y - bottom > fall * 0.7) d.r -= dt * d.size * 1.6;
              }
            }
            sim.drops = sim.drops.filter((d) => d.r > 0.4 || d.age < 1);
            s.shape.frame = thickness > 0 ? { x: s.width / 2, y: s.height / 2, w: W, h: H, radius, thickness } : null;
            s.shape.frameMerge = drop * 0.7;
            s.shape.strokes = necks;
            // A falling drop is drawn out by its own speed.
            solid(s, sim.drops.map((d) => { const k = Math.min(0.3, d.v / 1100); return { x: d.x, y: d.y, w: 2 * d.r * (1 - k * 0.5), h: 2 * d.r * (1 + k), radius: d.r }; }), drop * 0.42, drop * 0.45, 34);
            return makes || sim.drops.length > 0;
          }} />
      </span>
      <div style={{ position: 'relative', borderRadius: 'inherit' }}>{children}</div>
    </div>
  );
}

// ─── Splash ──────────────────────────────────────────────────────────────

export interface LiquidSplashProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /** Drops in one splash, 1..16. */
  count?: number;
  /** How far they fly, CSS px. */
  reach?: number;
  /** Width of the largest drop, CSS px. */
  drop?: number;
  /** Change it to splash from the middle without a press, such as when something is saved. */
  splashKey?: unknown;
  /** false: a press does nothing, and only `splashKey` splashes. */
  press?: boolean;
  material?: LiquidMaterialProp;
}

/** A press throws drops of metal out from under the finger. Wrap anything that is pressed. */
export function LiquidSplash({ children, count = 9, reach = 72, drop = 11, splashKey, press = true, material, style, onPointerDown, ...rest }: LiquidSplashProps) {
  const bleed = Math.ceil(reach + drop + 24), api = useRef<LiquidSurface | null>(null), root = useRef<HTMLSpanElement>(null), last = useRef(splashKey);
  const sim = useOnce(() => ({ drops: [] as Array<{ x: number; y: number; vx: number; vy: number; r: number; age: number }> }));
  const splash = (x: number, y: number) => {
    if (prefersReducedMotion()) return;
    const n = Math.max(1, Math.min(16, Math.round(count)));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + Math.random() * 0.7, speed = reach * (2.2 + Math.random() * 2);
      sim.drops.push({ x: x + bleed, y: y + bleed, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - reach * 0.9, r: (drop / 2) * (0.4 + 0.6 * Math.random()), age: 0 });
    }
    sim.drops.splice(0, Math.max(0, sim.drops.length - MAX_BODIES));
    api.current?.wake();
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: splashes when the key changes, and only then
  useEffect(() => {
    if (Object.is(last.current, splashKey)) return;
    last.current = splashKey;
    if (root.current) splash(root.current.offsetWidth / 2, root.current.offsetHeight / 2);
  }, [splashKey]);
  return (
    <span {...rest} ref={root} style={{ position: 'relative', display: 'inline-block', ...style }}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (!press || e.button !== 0) return;
        const r = e.currentTarget.getBoundingClientRect();
        splash(e.clientX - r.left, e.clientY - r.top);
      }}>
      {children}
      <Metal api={api} material={material} bleed={bleed} still={HIDDEN}
        step={(dt, s) => {
          for (const d of sim.drops) {
            d.age += dt;
            const drag = Math.exp(-dt * 4.2);
            d.vx *= drag; d.vy = d.vy * drag + 260 * dt;
            d.x += d.vx * dt; d.y += d.vy * dt;
            if (d.age > 0.38) d.r *= Math.exp(-dt * 5);
          }
          sim.drops = sim.drops.filter((d) => d.r > 0.5);
          // They leave as one piece and tear apart as they go.
          solid(s, sim.drops.map((d) => ({ x: d.x, y: d.y, w: 2 * d.r, h: 2 * d.r, radius: d.r })), drop * 0.4, drop * 0.6, 40);
          return sim.drops.length > 0;
        }} />
    </span>
  );
}

// ─── Trail ───────────────────────────────────────────────────────────────

export interface LiquidTrailProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Beads in the trail, 2..12. */
  count?: number;
  /** Width of the leading bead, CSS px. */
  size?: number;
  material?: LiquidMaterialProp;
}

/** A drop of metal that follows the pointer across its box and draws a tail of beads after it. When the pointer leaves, the beads catch up and rest as one drop. */
export function LiquidTrail({ children, count = 7, size = 26, material, style, onPointerEnter, onPointerDown, onPointerMove, onPointerLeave, ...rest }: LiquidTrailProps) {
  const api = useRef<LiquidSurface | null>(null), n = Math.max(2, Math.min(12, Math.round(count)));
  const sim = useOnce(() => ({ goal: null as { x: number; y: number } | null, beads: [] as Array<{ x: number; y: number }> }));
  const follow = (e: PointerEvent<HTMLDivElement>) => {
    // A finger stays with the box it came down in, so it can be past the edge.
    const r = e.currentTarget.getBoundingClientRect();
    sim.goal = { x: Math.max(0, Math.min(r.width, e.clientX - r.left)), y: Math.max(0, Math.min(r.height, e.clientY - r.top)) };
    api.current?.wake();
  };
  // Without touch-action the browser takes a finger for a scroll, or for a swipe to the page before, and the drop stops halfway.
  return (
    <div {...rest} style={{ position: 'relative', overflow: 'hidden', touchAction: 'none', userSelect: 'none', WebkitUserSelect: 'none', ...style }}
      onPointerEnter={(e) => { onPointerEnter?.(e); api.current?.setFlowing(true); }}
      onPointerDown={(e) => { onPointerDown?.(e); follow(e); }}
      onPointerMove={(e) => { onPointerMove?.(e); follow(e); }}
      onPointerLeave={(e) => { onPointerLeave?.(e); api.current?.setFlowing(false); }}>
      {children}
      <Metal api={api} material={material} flowing={false} still={HIDDEN}
        step={(dt, s) => {
          const goal = sim.goal ?? { x: s.width / 2, y: s.height / 2 };
          while (sim.beads.length < n) sim.beads.push({ ...goal });
          sim.beads.length = n;
          let far = 0;
          sim.beads.forEach((b, i) => {
            // Each bead runs after the one in front of it, a little slower.
            const to = i === 0 ? goal : sim.beads[i - 1], k = 1 - Math.exp(-dt * Math.max(6, 22 - i * 1.7));
            b.x += (to.x - b.x) * k; b.y += (to.y - b.y) * k;
            far = Math.max(far, Math.abs(goal.x - b.x) + Math.abs(goal.y - b.y));
          });
          solid(s, sim.beads.map((b, i) => { const r = (size / 2) * Math.max(0.25, 1 - 0.08 * i); return { x: b.x, y: b.y, w: 2 * r, h: 2 * r, radius: r }; }), size * 0.3, size * 0.5, size * 2.4);
          return far > 0.3;
        }} />
    </div>
  );
}
