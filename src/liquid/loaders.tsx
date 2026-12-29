/** Loaders: metal that keeps moving while there is no number, a vessel that fills when there is one, and numerals of metal. */
import { useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { canvasStyle, clamp01, CSS_METAL } from './components';
import { LiquidCounter } from './controls';
import { disc, Metal, solid, useKitStyles, useOnce } from './parts';
import { buildSdf } from './sdf';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidBody, type LiquidField, type LiquidShape } from './surface';
import { useIsoLayoutEffect, useLiquidSurface, type LiquidMaterialProp } from './useLiquidSurface';

// ─── Loader ──────────────────────────────────────────────────────────────

export interface LiquidLoaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Accessible name: what is being waited for. */
  label: string;
  /** `orbit` runs a comet of metal round a figure of eight. `beads` passes a swell along a row of three. */
  variant?: 'orbit' | 'beads';
  /** Height, CSS px. The width follows. */
  size?: number;
  material?: LiquidMaterialProp;
}

/** Waiting with no number to show: metal that keeps running, joining and parting. */
export function LiquidLoader({ label, variant = 'orbit', size = 40, material, style, ...rest }: LiquidLoaderProps) {
  const t = useRef(0), bleed = Math.ceil(size * 0.15), width = size * (variant === 'orbit' ? 2 : 2.1);
  return (
    <div {...rest} role="progressbar" aria-label={label} aria-busy="true" style={{ position: 'relative', width, height: size, flex: 'none', ...style }}>
      <Metal material={material} bleed={bleed} still={{ inset: 'auto', left: '50%', top: '50%', width: size * 0.4, height: size * 0.4, margin: -size * 0.2, borderRadius: '50%', background: CSS_METAL }}
        step={(dt, s) => {
          const still = prefersReducedMotion(), cx = s.width / 2, cy = s.height / 2;
          if (!still) t.current += dt;
          const bodies: LiquidBody[] = [];
          if (variant === 'orbit') {
            // A lemniscate: the head runs it, and each bead behind is a little later and a little smaller.
            for (let i = 0; i < 7; i++) {
              const a = t.current * 2.7 - i * 0.21, k = 1 + Math.sin(a) ** 2, r = size * 0.17 * (1 - 0.115 * i);
              bodies.push(disc(cx + (width * 0.4 * Math.cos(a)) / k, cy + (width * 0.4 * Math.sin(a) * Math.cos(a)) / k, r));
            }
          } else {
            for (let i = 0; i < 3; i++) {
              const up = Math.max(0, Math.sin(t.current * 3.4 - i * 0.8)) ** 2, r = size * 0.16 * (1 + 0.22 * up);
              bodies.push({ x: cx + (i - 1) * size * 0.47, y: cy + size * 0.13 - up * size * 0.3, w: 2 * r * (1 - 0.1 * up), h: 2 * r * (1 + 0.2 * up), radius: r });
            }
          }
          solid(s, bodies, size * 0.11, size * (variant === 'orbit' ? 0.2 : 0.3), size * 1.4);
          return !still;
        }} />
    </div>
  );
}

// ─── Vessel ──────────────────────────────────────────────────────────────

export interface LiquidVesselProps extends HTMLAttributes<HTMLDivElement> {
  /** 0..1 */
  value: number;
  label: string;
  /** Width and height, CSS px. */
  size?: number;
  /** Corner radius, CSS px. Left out, it is round. */
  radius?: number;
  /** Shows the percentage, on a float of frosted glass that is readable over any metal. Off unless you ask for it. */
  showValue?: boolean;
  /** The float rides on the surface of the metal. With false it stays in the middle. */
  float?: boolean;
  /** Shown on the float in place of the percentage. */
  children?: ReactNode;
  track?: string;
  material?: LiquidMaterialProp;
}

/** Progress as a level: metal rises in a vessel and slops as it comes, and each step up lets a drop fall in. The number can ride on the surface. */
export function LiquidVessel({ value, label, size = 112, radius, showValue = false, float = true, children, track = 'rgba(128,132,140,.2)', material, className = '', style, ...rest }: LiquidVesselProps) {
  useKitStyles();
  const v = clamp01(value), raft = useRef<HTMLSpanElement>(null);
  const p = useOnce(() => ({ level: new Spring(v, 34, 6.5), t: 0, was: v, drops: [] as Array<{ y: number; v: number }> }));
  const pct = Math.round(v * 100);
  return (
    <div {...rest} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className={`lm ${className}`}
      style={{ width: size, height: size, flex: 'none', borderRadius: radius ?? size / 2, overflow: 'hidden', isolation: 'isolate', background: track, fontSize: Math.max(11, size * 0.17), fontWeight: 600, ...style }}>
      <Metal material={material} flowing={v < 1} still={{ inset: 'auto 0 0 0', height: `${pct}%`, background: CSS_METAL }}
        step={(dt, s) => {
          const W = s.width, H = s.height, still = prefersReducedMotion(), r = W * 0.065;
          if (v > p.was + 0.004 && !still && p.drops.length < 3) p.drops.push({ y: -r, v: 0 });
          p.was = v;
          p.level.target = v;
          const rising = p.level.step(dt, 0.0004), L = clamp01(p.level.value), top = H * (1 - L);
          if (!still) p.t += dt;
          for (const d of p.drops) { d.v += 1500 * dt; d.y += d.v * dt; }
          // A drop that lands gives the level a push, and the push runs out as slop.
          if (p.drops.some((d) => d.y > top)) { p.level.velocity += 0.22; p.drops = p.drops.filter((d) => d.y <= top); }
          const slop = Math.max(v < 1 ? 0.22 : 0, Math.min(1, Math.abs(p.level.velocity) * 5)), wave = W * 0.23;
          const bodies: LiquidBody[] = L < 0.004 ? [] : [{ x: W / 2, y: top + H, w: W * 1.6, h: 2 * H, radius: 0 }];
          if (bodies.length > 0) for (let i = 0; i < 3; i++) bodies.push(disc(W * (0.5 + 0.4 * Math.sin(p.t * 1.1 + i * 2.1)), top + wave * 0.8 - W * 0.05 * slop * (1 + Math.sin(p.t * 2.6 + i * 1.9)), wave));
          for (const d of p.drops) bodies.push({ x: W / 2, y: d.y, w: 2 * r * 0.85, h: 2 * r * 1.2, radius: r });
          solid(s, bodies, W * 0.1, W * 0.14, size * 0.85);
          const el = raft.current;
          if (el) {
            // The float sits on the surface and tips with the slop. It stops short of the ends, where a round vessel has no room for it.
            const room = Math.min(H / 2, el.offsetHeight / 2 + H * 0.1), bob = still ? 0 : Math.sin(p.t * 2.6 + 1.9);
            const y = float ? Math.max(room, Math.min(H - room, top - W * 0.03 * slop * bob)) : H / 2;
            el.style.transform = `translate(-50%, ${(y - el.offsetHeight / 2).toFixed(2)}px) rotate(${(float ? 3.5 * slop * Math.cos(p.t * 2.6 + 1.9) * (still ? 0 : 1) : 0).toFixed(2)}deg)`;
          }
          return rising || p.drops.length > 0 || (v > 0 && v < 1 && !still);
        }} />
      {(showValue || children !== undefined) && (
        <span ref={raft} className="lm-float" aria-hidden={children === undefined ? true : undefined} style={{ transform: `translate(-50%, ${(float ? 1 - v : 0.5) * size}px) translateY(-50%)` }}>
          {children ?? <span style={{ display: 'inline-flex', alignItems: 'baseline' }}><LiquidCounter value={pct} />%</span>}
        </span>
      )}
    </div>
  );
}

// ─── Digits ──────────────────────────────────────────────────────────────

/** How one number becomes the next. `pour`, `bead` and `whirl` are quiet enough for a loader; `melt`, `burst` and `spikes` are for a number that is an event. */
export type LiquidDigitsChange = 'pour' | 'bead' | 'whirl' | 'melt' | 'burst' | 'spikes';

export interface LiquidDigitsProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
  format?: Intl.NumberFormatOptions;
  locales?: Intl.LocalesArgument;
  /** Height of the numerals, CSS px. Where there is no room for the whole number it is drawn smaller. */
  size?: number;
  /** Fewest places it takes up. A loader with 4 keeps its width from 0% to 100%. */
  places?: number;
  /** How one number becomes the next. */
  change?: LiquidDigitsChange;
  /** Numerals from a font of yours, as in CSS and without a size, such as `900 ui-rounded`. Left out, it draws its own round ones. */
  font?: string;
  flowing?: boolean;
  material?: LiquidMaterialProp;
}

/** Thickness of the tube the kit's own numerals are bent from, where a numeral is 100 high. */
const TUBE = 17;
/** The kit's own numerals: the centre line of one round tube each, and drops, in a box 100 high. */
const NUMERALS: Record<string, { w: number; d?: string; drops?: ReadonlyArray<readonly [number, number, number]> }> = {
  0: { w: 66, d: 'M11,36 C11,2 55,2 55,36 V64 C55,98 11,98 11,64 Z' },
  1: { w: 46, d: 'M11,30 L28,10 V90' },
  2: { w: 64, d: 'M11,31 C11,2 53,2 53,31 C53,54 11,60 11,90 H54' },
  3: { w: 64, d: 'M12,21 C22,5 53,5 53,28 C53,43 41,49 28,49 C42,49 54,55 54,70 C54,96 19,96 10,78' },
  4: { w: 68, d: 'M45,90 V10 L11,65 H58' },
  5: { w: 64, d: 'M51,10 H19 L15,45 C27,35 54,39 54,64 C54,96 19,96 10,78' },
  6: { w: 66, d: 'M46,10 C25,18 11,42 11,65 C11,98 55,98 55,65 C55,38 16,38 11,62' },
  7: { w: 62, d: 'M10,10 H53 L26,90' },
  8: { w: 66, d: 'M33,48 C8,48 8,10 33,10 C58,10 58,48 33,48 C4,48 4,90 33,90 C62,90 62,48 33,48 Z' },
  9: { w: 66, d: 'M20,90 C41,82 55,58 55,35 C55,2 11,2 11,35 C11,62 50,62 55,38' },
  '%': { w: 88, d: 'M64,12 L24,88', drops: [[18,26,13], [70,74,13]] },
  '.': { w: 30, drops: [[15,87,11]] },
  ',': { w: 30, d: 'M16,88 L12,101', drops: [[15,87,11]] },
  ':': { w: 30, drops: [[15,36,11], [15,80,11]] },
  '-': { w: 52, d: 'M12,52 H40' },
  '\u2212': { w: 52, d: 'M12,52 H40' },
  '+': { w: 62, d: 'M12,52 H50 M31,33 V71' },
  '\u2007': { w: 66 }, ' ': { w: 28 }, '\u00a0': { w: 28 }, '\u202f': { w: 20 },
};
const cssFont = (font: string, px: number) => { const cut = /^(.*?)\s*([^\d\s].*)$/.exec(font); return `${cut?.[1] || 700} ${px}px ${cut?.[2] ?? 'system-ui'}`; };
let pen: CanvasRenderingContext2D | null | undefined;
/** Size at which a font's numerals stand `size` high, and how wide one character is then. */
function setIn(font: string, size: number, c: string): { px: number; w: number } {
  if (typeof document === 'undefined') return { px: size * 1.38, w: size * 0.62 };
  pen ??= document.createElement('canvas').getContext('2d');
  if (!pen) return { px: size * 1.38, w: size * 0.62 };
  pen.font = cssFont(font, 100);
  const px = (size * 100) / (pen.measureText('0').actualBoundingBoxAscent || 72);
  pen.font = cssFont(font, px);
  // Numerals share one width, so a number does not shift as it counts.
  return { px, w: pen.measureText(/\d/.test(c) ? '0' : c).width };
}
/** The kit's numerals share one width too, wide enough for the widest. */
const PLACE = 68;
const own = (c: string) => (/[\d\u2007]/.test(c) ? PLACE : NUMERALS[c].w);
const advance = (c: string, size: number, font: string | undefined) => (font === undefined && NUMERALS[c] ? (own(c) * size) / 100 : setIn(font ?? '800 system-ui', size, c).w);

/** Each character is measured once and kept: a number that changes only puts shapes it already has side by side. */
const cast = new Map<string, LiquidField | null>();
function glyph(c: string, size: number, font: string | undefined, pad: number, res: number): LiquidField | null {
  const key = `${font ?? ''}|${size}|${pad}|${res.toFixed(3)}|${c}`;
  if (cast.has(key)) return cast.get(key) ?? null;
  const drawn = font === undefined ? NUMERALS[c] : undefined, w = advance(c, size, font);
  const field = drawn && !drawn.d && !drawn.drops ? null : buildSdf(w + 2 * pad, size + 2 * pad, (ctx) => {
    ctx.translate(pad, pad);
    if (drawn) {
      ctx.scale(size / 100, size / 100);
      ctx.translate((own(c) - drawn.w) / 2, 0);
      ctx.lineWidth = TUBE; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (drawn.d) ctx.stroke(new Path2D(drawn.d));
      for (const [x, y, r] of drawn.drops ?? []) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    } else {
      ctx.font = cssFont(font ?? '800 system-ui', setIn(font ?? '800 system-ui', size, c).px);
      ctx.fillText(c, 0, size);
    }
  }, res);
  if (cast.size > 400) cast.clear();
  cast.set(key, field);
  return field;
}

/** Seconds each change takes, the metal it needs round the number as a share of its height, and how far apart the numerals start. */
const CHANGE: Record<LiquidDigitsChange, { s: number; room: number; apart: number }> = {
  pour: { s: 0.8, room: 0.18, apart: 0 }, bead: { s: 0.75, room: 0.18, apart: 0.08 }, whirl: { s: 1, room: 0.2, apart: 0.1 },
  melt: { s: 1.5, room: 0.22, apart: 0 }, burst: { s: 1.4, room: 0.6, apart: 0.05 }, spikes: { s: 1.3, room: 0.3, apart: 0.09 },
};
const ease = (t: number) => t * t * (3 - 2 * t);
type Cell = { x: number; w: number };
/** Drops that carry a numeral off and gather as the next one. `on` holds where they leave and land, picked once per change. */
function drops(cells: LiquidShape['change'] & object, on: Array<{ cell: number; a: number[]; b: number[]; turn: number }>, size: number, room: number): LiquidBody[] {
  return on.map(({ cell, a, b, turn }) => {
    // They swell up on the numeral first, fly, and sink into the next one only once they have landed.
    const { t } = cells.cells[cell], fly = clamp01((t - 0.12) / 0.7), go = ease(fly), out = Math.sin(Math.PI * fly ** 0.75) * room * (0.65 + 0.35 * Math.sin(turn * 7));
    const grow = ease(clamp01(t / 0.16)) * ease(clamp01((1 - t) / 0.2)), r = size * (0.085 + 0.045 * Math.abs(Math.sin(turn * 3))) * grow, spin = turn + 1.8 * fly;
    return { x: a[0] + (b[0] - a[0]) * go + Math.cos(spin) * out, y: a[1] + (b[1] - a[1]) * go + Math.sin(spin) * out, w: 2 * r, h: 2 * r, radius: r };
  });
}
/** A crown round the bead in each cell. It stays inside its own place sideways, so no numeral is pierced by its neighbour. */
function spikes(cells: LiquidShape['change'] & object, size: number): LiquidShape['strokes'] {
  const each = Math.min(12, Math.floor(32 / Math.max(1, cells.cells.length)));
  return cells.cells.flatMap(({ x, w, t }, c) => {
    const up = ease(clamp01((t - 0.2) / 0.25)) * ease(clamp01((0.82 - t) / 0.27));
    if (up <= 0.01) return [];
    return Array.from({ length: each }, (_, i) => {
      const turn = ((i + c * 0.5) / each) * 2 * Math.PI + 0.5 * t, long = 0.72 + 0.28 * Math.sin(i * 2.4 + t * 9);
      const reach = (k: number, side: number) => size * 0.17 + (k - size * 0.17) * up * long * side;
      return { x1: x + Math.cos(turn) * size * 0.14, y1: cells.y + Math.sin(turn) * size * 0.14, x2: x + Math.cos(turn) * reach(Math.min(w * 0.6, size * 0.6), 1), y2: cells.y + Math.sin(turn) * reach(size * 0.72, 1), radius: size * 0.075 * up, taper: size * 0.006 };
    });
  });
}

/** A number in one piece of metal. When it changes, the metal of the old number becomes the new one. */
export function LiquidDigits({ value, format, locales = 'en-US', size = 72, places = 0, change = 'pour', font, flowing = true, material, className = '', style, ...rest }: LiquidDigitsProps) {
  useKitStyles();
  const text = new Intl.NumberFormat(locales, format).format(value), chars = [...text.padStart(places, '\u2007')], said = chars.join('');
  const host = useRef<HTMLSpanElement>(null), piece = useRef<HTMLSpanElement>(null), canvas = useRef<HTMLCanvasElement>(null), [, settle] = useState(0), [fit, setFit] = useState(1);
  // The kit's own numerals are round tubes, which need fewer samples than the corners and hairlines of a font.
  const how = CHANGE[change], pad = Math.ceil(size * how.room), res = Math.min(2, (font === undefined ? 128 : 256) / size, 700 / (size + 2 * pad)), gap = font === undefined ? size * 0.07 : 0;
  const span = (what: string[]) => Math.ceil(what.reduce((sum, c) => sum + advance(c, size, font) + gap, -gap));
  const p = useOnce(() => ({ key: '', chars: [] as string[], prev: [] as string[], from: null as LiquidField | null, to: null as LiquidField | null, t: 1, cells: [] as Cell[], on: [] as Parameters<typeof drops>[1], size: 0, wide: 0, box: 0, glide: null as Animation | null }));
  // The box is as wide as the number. The metal in it is held at the right edge, and while a number changes it has room for both, so a longer old one is not cut off.
  const wide = span(chars), room = Math.max(wide, p.chars.length ? span(p.chars) : 0, p.t < 1 && p.prev.length ? span(p.prev) : 0);
  /** Font of the still number. A font's numerals can be wider than the kit's own, and they have to fit the same box. */
  const still = () => { const f = font ?? '800 system-ui', set = [...text].map((c) => setIn(f, size, c)); return cssFont(f, set[0].px * Math.min(1, wide / set.reduce((sum, c) => sum + c.w, 0))); };
  /** Where each character stands, from the right edge of a canvas `across` CSS px wide. */
  const stand = (what: string[], across: number): Cell[] => {
    let x = across - pad;
    return [...what].reverse().map((c) => { const w = advance(c, size, font); x -= w; const at = { x: x + w / 2, w }; x -= gap; return at; });
  };
  /** The characters side by side as one shape. */
  const compose = (what: string[], across: number): LiquidField => {
    const W = Math.max(1, Math.round(across * res)), H = Math.max(1, Math.round((size + 2 * pad) * res)), far = pad * 1.4, data = new Float32Array(W * H).fill(far);
    for (const [i, { x, w }] of stand(what, across).entries()) {
      const g = glyph(what[what.length - 1 - i], size, font, pad, res), x0 = Math.round((x - w / 2 - pad) * res);
      if (g) for (let gy = 0; gy < Math.min(H, g.height); gy++) for (let gx = Math.max(0, -x0); gx < Math.min(g.width, W - x0); gx++) {
        const at = gy * W + x0 + gx, d = g.data[gy * g.width + gx];
        if (d < data[at]) data[at] = d;
      }
    }
    return { data, width: W, height: H };
  };
  /** The places that hold something else now. Melting takes the whole number along. */
  const changed = (across: number): Cell[] => {
    const a = stand(p.prev, across), b = stand(p.chars, across), cells: Cell[] = [];
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
      const same = p.prev[p.prev.length - 1 - i] === p.chars[p.chars.length - 1 - i] && Math.abs((a[i]?.x ?? 0) - (b[i]?.x ?? 0)) < 0.5;
      if (same) continue;
      const both = [a[i], b[i]].filter(Boolean), l = Math.min(...both.map((c) => c.x - c.w / 2)) - gap / 2, r = Math.max(...both.map((c) => c.x + c.w / 2)) + gap / 2;
      cells.push({ x: (l + r) / 2, w: r - l });
    }
    if (change !== 'melt' || !cells.length) return cells;
    const w = Math.max(span(p.prev), span(p.chars)) + gap;
    return [{ x: across - pad + gap / 2 - w / 2, w }];
  };
  /** Points inside a shape within a cell, spread evenly. An empty place gives its middle. */
  const points = (f: LiquidField, { x, w }: Cell, n: number): number[][] => {
    const all: number[][] = [];
    for (let gy = 0; gy < f.height; gy += 3) for (let gx = Math.max(0, Math.round((x - w / 2) * res)); gx < Math.min(f.width, (x + w / 2) * res); gx += 3) if (f.data[gy * f.width + gx] < -size * 0.05) all.push([gx / res, gy / res]);
    return Array.from({ length: n }, (_, i) => all[Math.floor(((i + 0.5) / n) * all.length)] ?? [x, pad + size / 2]);
  };
  const { fallback } = useLiquidSurface(piece, canvas, {
    material, flowing, bleed: pad,
    step: (dt, s) => {
      // Drawn small it needs fewer pixels, and so does metal on the move, which is the most work and too quick to look at closely.
      s.maxDpr = Math.min(p.t < 1 ? 2 : Number.POSITIVE_INFINITY, Math.max(1, (window.devicePixelRatio || 1) * fit));
      // A change under way is finished first, only faster, and then goes to the latest number.
      const fresh = said !== p.chars.join(''), start = fresh && p.t >= 1, key = `${size}|${font}|${change}|${s.width}`;
      if (start) { p.prev = p.chars; p.chars = chars; p.t = prefersReducedMotion() || p.prev.length === 0 ? 1 : 0; }
      if (start || key !== p.key) {
        const was = start && key === p.key ? p.to : null;
        p.key = key;
        p.to = compose(p.chars, s.width);
        p.from = p.t >= 1 ? null : was ?? compose(p.prev, s.width);
        p.cells = p.from ? changed(s.width) : [];
        const n = Math.max(1, Math.min(8, Math.floor(24 / Math.max(1, p.cells.length))));
        p.on = p.from && change === 'burst' ? p.cells.slice(0, 12).flatMap((c, cell) => {
          const a = points(p.from as LiquidField, c, n), b = points(p.to as LiquidField, c, n);
          return a.map((at, i) => ({ cell, a: at, b: b[(i * 3) % n], turn: (i / n) * 2 * Math.PI + cell }));
        }) : [];
      }
      s.shape.bevel = font === undefined ? (size * TUBE) / 200 : size * 0.09;
      s.shape.pattern = size * 1.5;
      s.shape.bodies = []; s.shape.strokes = []; s.shape.change = null;
      if (p.t < 1 && p.from) {
        p.t = Math.min(1, p.t + (dt / how.s) * (fresh ? 2.2 : 1));
        s.shape.sdf = p.from; s.shape.sdfTo = p.to; s.shape.pour = ease(p.t);
        // More numerals than can move on their own are poured.
        if (change !== 'pour' && p.cells.length <= 12) {
          const last = p.cells.length - 1, apart = last > 0 ? Math.min(how.apart, 0.3 / last) : 0;
          const now = { kind: change === 'spikes' ? 'bead' as const : change, y: pad + size / 2, height: size, cells: p.cells.map((c, i) => ({ ...c, t: clamp01((p.t - i * apart) / (1 - last * apart)) })) };
          s.shape.change = now;
          s.shape.merge = size * (change === 'spikes' ? 0.06 : 0.1);
          if (change === 'burst') s.shape.bodies = drops(now, p.on, size, pad - size * 0.17);
          if (change === 'spikes') s.shape.strokes = spikes(now, size);
        }
        if (p.t < 1) return true;
        s.shape.change = null; s.shape.bodies = []; s.shape.strokes = [];
        settle((n) => n + 1);
      }
      p.from = null; s.shape.sdf = p.to; s.shape.sdfTo = null;
      return said !== p.chars.join('');
    },
  });
  // A number that takes up more or less room would push what stands beside it at once. Its box glides to the new width instead, and everything moves along.
  useIsoLayoutEffect(() => {
    const el = host.current;
    if (!el || (p.wide === wide && p.size === size)) return;
    const from = p.glide ? el.offsetWidth : p.box, glides = p.size === size && !prefersReducedMotion();
    p.glide?.cancel();
    p.glide = null; p.wide = wide; p.size = size; p.box = el.offsetWidth;
    const now = p.box ? Math.min(1, p.box / wide) : fit;
    setFit(now);
    if (!glides || !from || from === p.box || !el.animate) return;
    const timing = { duration: 600, easing: 'cubic-bezier(.3,0,.1,1)' };
    const glide = el.animate([{ width: `${from}px`, height: `${size * fit}px` }, { width: `${p.box}px`, height: `${size * now}px` }], timing);
    if (now !== fit) piece.current?.animate([{ transform: `scale(${fit})` }, { transform: `scale(${now})` }], timing);
    glide.onfinish = () => { p.glide = null; };
    p.glide = glide;
  });
  // It gets less room than it needs on a narrow screen, or beside others in a row.
  useIsoLayoutEffect(() => {
    const el = host.current;
    if (!el) return;
    const ro = new ResizeObserver(() => { if (!p.glide && el.offsetWidth) { p.box = el.offsetWidth; setFit(Math.min(1, p.box / p.wide)); } });
    ro.observe(el);
    return () => ro.disconnect();
  }, [p]);
  return (
    <span {...rest} ref={host} className={`lm ${className}`} style={{ display: 'inline-block', width: wide, height: size * fit, minWidth: 0, maxWidth: '100%', flex: '0 1 auto', verticalAlign: 'baseline', ...style }}>
      <span className="lm-sr">{text}</span>
      <span ref={piece} aria-hidden="true" style={{ position: 'absolute', right: 0, top: 0, width: room, height: size, transform: fit < 1 ? `scale(${fit})` : undefined, transformOrigin: '100% 0' }}>
        {fallback
          ? <span key={still()} style={{ position: 'absolute', right: 0, top: '-.3em', padding: '.3em 0', font: still(), fontVariantNumeric: 'tabular-nums', lineHeight: `${size}px`, whiteSpace: 'pre', background: CSS_METAL, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{text}</span>
          : <canvas ref={canvas} width={0} height={0} style={canvasStyle(pad)} />}
      </span>
    </span>
  );
}
