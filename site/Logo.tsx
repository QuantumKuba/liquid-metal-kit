import { useEffect, useRef, type HTMLAttributes } from 'react';
import { Spring, useLiquidSurface, type LiquidMaterialProp } from 'liquid-metal-kit';

/** The mark as one outline, for places that cannot run the metal: the tab icon, a page without WebGL2. */
export const MARK = 'M18 4h1a9 9 0 0 1 9 9v23a5 5 0 0 0 5 5h13a9 9 0 0 1 9 9v1a9 9 0 0 1-9 9H18a9 9 0 0 1-9-9V13a9 9 0 0 1 9-9zM43.500 8.500a10.500 10.500 0 1 1 0 21a10.500 10.500 0 0 1 0-21z';

// In a box of 64: centre, full size, corner radius, and how long each part waits before it moves.
const PARTS = [
  { x: 18.5, y: 32, w: 19, h: 56, r: 9, wait: 0 },       // the stem
  { x: 32, y: 50.5, w: 46, h: 19, r: 9, wait: 0.1 },     // the foot, which flows out of it
  { x: 43.5, y: 19, w: 21, h: 21, r: 10.5, wait: 0.34 }, // the bead, which pinches off
] as const;
// Gathered, the stem is one drop as heavy as the whole mark, and the other two wait inside it.
const DROP = { x: 32, y: 34, w: 46, h: 46, r: 23 }, SEED = { x: 32, y: 36, w: 6, h: 6, r: 3 };
const KEYS = ['x', 'y', 'w', 'h', 'r'] as const;

export interface LogoProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Height of the mark, CSS px. It sits in the middle of the element, which may be larger. */
  size?: number;
  /** false gathers the mark into one drop. */
  formed?: boolean;
  material?: LiquidMaterialProp;
  flowing?: boolean;
  /** The bead follows the pointer, and a press gathers the mark and lets it form again. */
  interactive?: boolean;
  label?: string;
}

/** The kit's mark: an L of liquid metal and the bead that pinched off it. One drop splits to make it. */
export function Logo({ size = 48, formed = true, material, flowing = true, interactive = false, label, style, ...rest }: LogoProps) {
  const host = useRef<HTMLSpanElement>(null), canvas = useRef<HTMLCanvasElement>(null), k = size / 64, bleed = Math.ceil(size * 0.1);
  const sim = useRef({
    parts: PARTS.map((p, i) => KEYS.map((key) => new Spring((formed ? p : i === 0 ? DROP : SEED)[key], key === 'x' || key === 'y' ? 150 : 210, key === 'x' || key === 'y' ? 11.5 : 15))),
    since: 9, formed, pointer: null as { x: number; y: number } | null, again: 0,
  }).current;
  if (sim.formed !== formed) { sim.formed = formed; sim.since = 0; }
  const { surface, fallback } = useLiquidSurface(host, canvas, {
    material, flowing, bleed,
    step: (dt, s) => {
      sim.since += dt;
      if (sim.again > 0 && (sim.again -= dt) <= 0) { sim.formed = formed; sim.since = 0; }
      const ox = s.width / 2 - 32 * k, oy = s.height / 2 - 32 * k;
      let moving = sim.again > 0;
      s.shape.bodies = PARTS.map((p, i) => {
        // Forming, the stem leads; gathering, the bead goes home first.
        const wait = sim.formed ? p.wait : 0.34 - p.wait, first = sim.since >= wait, second = sim.since >= wait + 0.16;
        // The bead swells before it leaves, and shrinks only once it is back inside.
        const moved = i === 2 && sim.formed ? second : first, sized = i === 2 && !sim.formed ? second : first;
        const pose = (done: boolean) => (sim.formed === done ? p : i === 0 ? DROP : SEED);
        const [x, y, w, h, r] = sim.parts[i].map((spring, j) => {
          spring.target = pose(j < 2 ? moved : sized)[KEYS[j]];
          if (i === 2 && j < 2 && sim.formed && moved && sim.pointer) spring.target = (j === 0 ? sim.pointer.x - ox : sim.pointer.y - oy) / k;
          if (spring.step(dt, 0.02)) moving = true;
          return spring.value;
        });
        if (!second) moving = true;
        return { x: ox + x * k, y: oy + y * k, w: Math.max(0, w) * k, h: Math.max(0, h) * k, radius: Math.max(0, r) * k };
      });
      s.shape.merge = 7 * k;
      s.shape.bevel = 9 * k;
      s.shape.pattern = size * 0.85;
      return moving;
    },
  });
  useEffect(() => { surface.current?.wake(); });
  const at = (e: { clientX: number; clientY: number; currentTarget: Element }) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left + bleed, y: e.clientY - r.top + bleed };
  };
  const handlers: HTMLAttributes<HTMLSpanElement> = interactive ? {
    onPointerMove: (e) => { sim.pointer = at(e); surface.current?.wake(); },
    onPointerLeave: () => { sim.pointer = null; surface.current?.wake(); },
    onPointerDown: () => { sim.pointer = null; sim.formed = !formed; sim.since = 0; sim.again = 0.75; surface.current?.wake(); },
  } : {};
  return (
    <span {...handlers} {...rest} ref={host} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      style={{ position: 'relative', display: 'inline-block', width: size, height: size, flex: 'none', ...style }}>
      {fallback
        ? <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64" style={{ position: 'absolute', inset: 0, margin: 'auto' }}><path d={MARK} fill="#c9ccd2" /></svg>
        : <canvas ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: -bleed, width: `calc(100% + ${2 * bleed}px)`, height: `calc(100% + ${2 * bleed}px)`, pointerEvents: 'none' }} />}
    </span>
  );
}
