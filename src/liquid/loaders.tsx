/** Loaders: metal that keeps moving while there is no number, a vessel that fills when there is one, and numerals of metal. */
import { useRef, type HTMLAttributes } from 'react';
import { canvasStyle, clamp01, CSS_METAL } from './components';
import { LiquidCounter } from './controls';
import { disc, Metal, solid, useKitStyles, useOnce } from './parts';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidBody, type LiquidSurface } from './surface';
import { useLiquidSurface, type LiquidMaterialProp } from './useLiquidSurface';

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

export interface LiquidVesselProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** 0..1 */
  value: number;
  label: string;
  /** Width and height, CSS px. */
  size?: number;
  /** Corner radius, CSS px. Left out, it is round. */
  radius?: number;
  /** Shows the percentage inside. It is dark where the metal has risen over it. */
  showValue?: boolean;
  track?: string;
  material?: LiquidMaterialProp;
}

/** Progress as a level: metal rises in a vessel and slops as it comes. Each step up lets a drop fall in. */
export function LiquidVessel({ value, label, size = 112, radius, showValue = true, track = 'rgba(128,132,140,.2)', material, className = '', style, ...rest }: LiquidVesselProps) {
  useKitStyles();
  const v = clamp01(value), above = useRef<HTMLSpanElement>(null), under = useRef<HTMLSpanElement>(null);
  const p = useOnce(() => ({ level: new Spring(v, 34, 6.5), t: 0, was: v, drops: [] as Array<{ y: number; v: number }> }));
  const pct = Math.round(v * 100), number = <span style={{ display: 'inline-flex', alignItems: 'baseline' }}><LiquidCounter value={pct} />%</span>, layer = { position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' } as const;
  return (
    <div {...rest} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className={`lm ${className}`}
      style={{ width: size, height: size, flex: 'none', borderRadius: radius ?? size / 2, overflow: 'hidden', isolation: 'isolate', background: track, fontSize: size * 0.24, fontWeight: 600, ...style }}>
      {showValue && <span ref={above} aria-hidden="true" style={layer}>{number}</span>}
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
          const cut = ((top / H) * 100).toFixed(2);
          if (above.current) above.current.style.clipPath = `inset(0 0 ${(100 - Number(cut)).toFixed(2)}% 0)`;
          if (under.current) under.current.style.clipPath = `inset(${cut}% 0 0 0)`;
          return rising || p.drops.length > 0 || (v > 0 && v < 1 && !still);
        }} />
      {showValue && <span ref={under} aria-hidden="true" style={{ ...layer, color: '#0b0d0e', clipPath: `inset(${100 - pct}% 0 0 0)` }}>{number}</span>}
    </div>
  );
}

// ─── Digits ──────────────────────────────────────────────────────────────

export interface LiquidDigitsProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  value: number;
  format?: Intl.NumberFormatOptions;
  locales?: Intl.LocalesArgument;
  /** Height of the numerals, CSS px. */
  size?: number;
  /** Fewest places shown. Unused ones on the left stay as empty moulds, so a loader keeps its width from 0 to 100. */
  places?: number;
  /** Shows the empty channels of each numeral. */
  mould?: boolean;
  flowing?: boolean;
  material?: LiquidMaterialProp;
}

// A numeral is a mould of seven channels between six corners: top, right upper, right lower, bottom, left lower, left upper, middle.
const CHANNELS = [[0, 1], [1, 3], [3, 5], [4, 5], [2, 4], [0, 2], [2, 3]] as const;
const FILLED: Record<string, string> = { 0: '1111110', 1: '0110000', 2: '1101101', 3: '1111001', 4: '0110011', 5: '1011011', 6: '1011111', 7: '1110000', 8: '1111111', 9: '1111011', '-': '0000001', '\u2212': '0000001', '\u2007': '0000000' };
type Kind = 'numeral' | 'dot' | 'comma' | 'colon' | 'percent' | 'gap';
const KINDS: Record<string, Kind> = { '.': 'dot', ',': 'comma', ':': 'colon', '%': 'percent', ' ': 'gap', '\u00a0': 'gap', '\u202f': 'gap' };
const kindOf = (c: string): Kind | null => (c in FILLED ? 'numeral' : KINDS[c] ?? null);
/** Widths as shares of the height. */
const WIDE: Record<Kind, number> = { numeral: 0.56, dot: 0.15, comma: 0.15, colon: 0.15, percent: 0.62, gap: 0.2 };
const GROOVE = 'rgba(128,132,140,.17)';
const SLANT = 0.1;
/** Radius of a drop of the percent sign, as a share of the height. */
const PCT = 0.125;

interface Place { kind: Kind; shows: string; on: Spring; channels: Array<{ fill: Spring; end: 0 | 1 }> }

/** Sets a place to a new numeral: says which channels drain and which fill, and from which corner. */
function pour(q: Place, c: string): void {
  const next = FILLED[c] ?? '', old = q.channels.map((k) => k.fill.target === 1);
  const corners = (lit: (i: number) => boolean) => new Set(CHANNELS.flatMap((ab, i) => (lit(i) ? ab : [])));
  const stays = corners((i) => old[i] && next[i] === '1'), wet = corners((i) => old[i]), keeps = corners((i) => next[i] === '1');
  q.channels.forEach((k, i) => {
    const [a, b] = CHANNELS[i], lit = next[i] === '1';
    if (lit === old[i]) return;
    // Metal comes in from a corner that already holds some, and runs out towards one that keeps some.
    const from = lit ? (stays.has(a) ? 0 : stays.has(b) ? 1 : wet.has(b) && !wet.has(a) ? 1 : 0) : keeps.has(a) ? 0 : keeps.has(b) ? 1 : 1;
    if (k.fill.value < 0.05 || k.fill.value > 0.95) k.end = from;
    // It runs out quickly and comes in slowly, so the old numeral lets go before the new one has set.
    k.fill.stiffness = lit ? 58 : 150; k.fill.damping = lit ? 12.5 : 20;
    k.fill.target = lit ? 1 : 0;
  });
  q.shows = c;
}

/** One run of numerals in one piece of metal. */
function Mould({ chars, size, mould, flowing, material }: { chars: string[]; size: number; mould: boolean; flowing: boolean; material?: LiquidMaterialProp }) {
  const host = useRef<HTMLSpanElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const t = size * 0.15, r = t / 2, bleed = Math.ceil(t), space = size * 0.15;
  let x = 0;
  const cells = chars.map((c) => { const kind = kindOf(c) ?? 'gap', w = WIDE[kind] * size, cell = { c, kind, x, w }; x += w + space; return cell; });
  const width = Math.max(1, x - space + size * SLANT);
  // Kept from the right, so the ones stay the ones when the number grows.
  const places = useOnce(() => [] as Place[]);
  // The numerals lean a little, as on a good display: every point above the middle sits further right.
  const lean = (px: number, py: number) => ({ x: px + (size / 2 - py) * SLANT + size * SLANT * 0.5, y: py });
  const corner = (cell: { x: number; w: number }, n: number) => lean(cell.x + (n % 2 === 0 ? r : cell.w - r), n < 2 ? r : n < 4 ? size / 2 : size - r);
  const slash = (cell: { x: number; w: number }) => [lean(cell.x + cell.w - r, r), lean(cell.x + r, size - r)] as const;
  const { fallback } = useLiquidSurface(host, canvas, {
    material, flowing, bleed,
    step: (dt, s) => {
      const strokes: LiquidSurface['shape']['strokes'] = [], bodies: LiquidBody[] = [];
      let moving = false;
      places.length = cells.length;
      cells.forEach((cell, i) => {
        const at = cells.length - 1 - i, o = bleed;
        let q = places[at];
        if (!q || q.kind !== cell.kind) q = places[at] = { kind: cell.kind, shows: '', on: new Spring(0, 90, 14), channels: CHANNELS.map((_, n) => ({ fill: new Spring(0, 58 + n * 4, 12.5), end: 0 as 0 | 1 })) };
        if (q.shows !== cell.c) { if (cell.kind === 'numeral') pour(q, cell.c); else q.shows = cell.c; }
        q.on.target = 1;
        if (q.on.step(dt, 0.004)) moving = true;
        const on = Math.max(0, q.on.value), mid = cell.x + cell.w / 2;
        const bead = (px: number, py: number, radius: number) => { const at = lean(px, py); bodies.push(disc(at.x + o, at.y + o, radius)); };
        if (cell.kind === 'numeral') q.channels.forEach((k, n) => {
          if (k.fill.step(dt, 0.003)) moving = true;
          const f = clamp01(k.fill.value);
          if (f < 0.02) return;
          const a = corner(cell, CHANNELS[n][k.end]), b = corner(cell, CHANNELS[n][1 - k.end]), thick = r * Math.min(1, f * 4);
          // The front of running metal is a bead a little fatter than what follows it.
          strokes.push({ x1: a.x + o, y1: a.y + o, x2: a.x + (b.x - a.x) * f + o, y2: a.y + (b.y - a.y) * f + o, radius: thick, taper: thick * (1 + 0.28 * Math.min(1, Math.abs(k.fill.velocity) * 0.3)) });
        });
        else if (cell.kind === 'dot' || cell.kind === 'comma') {
          bead(mid, size - r, r * 1.05 * on);
          const a = lean(mid, size - r);
          if (cell.kind === 'comma') strokes.push({ x1: a.x + o, y1: a.y + o, x2: a.x + o - r * 0.8 * on, y2: a.y + o + r * 1.5 * on, radius: r * 0.7 * on, taper: r * 0.25 * on });
        } else if (cell.kind === 'colon') { bead(mid, size * 0.3, r * 1.05 * on); bead(mid, size * 0.72, r * 1.05 * on); }
        else if (cell.kind === 'percent') {
          // Two drops and the stroke between them, poured from the top.
          const [top, foot] = slash(cell), f = clamp01(on);
          bead(cell.x + PCT * size, PCT * size, PCT * size * on); bead(cell.x + cell.w - PCT * size, size - PCT * size, PCT * size * on);
          strokes.push({ x1: top.x + o, y1: top.y + o, x2: top.x + (foot.x - top.x) * f + o, y2: top.y + (foot.y - top.y) * f + o, radius: r * 0.8 });
        }
      });
      s.shape.strokes = strokes;
      // Joined corners would swell if they merged far: just enough to weld them.
      solid(s, bodies, r * 0.95, t * 0.22, size * 1.5);
      return moving;
    },
  });
  const line = (a: { x: number; y: number }, b: { x: number; y: number }, key: string, stroke: string) => <line key={key} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke} />;
  return (
    <span ref={host} aria-hidden="true" style={{ position: 'relative', display: 'inline-block', width, height: size, flex: 'none' }}>
      {(mould || fallback) && (
        <svg width={width} height={size} viewBox={`0 0 ${width} ${size}`} fill="none" strokeWidth={t * 0.78} strokeLinecap="round" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
          {cells.map((cell, i) => {
            const k = `${i}`;
            if (cell.kind === 'numeral') return CHANNELS.map(([a, b], n) => {
              const lit = fallback && FILLED[cell.c][n] === '1';
              return mould || lit ? line(corner(cell, a), corner(cell, b), `${k}-${n}`, lit ? '#c9ccd2' : GROOVE) : null;
            });
            if (cell.kind === 'gap') return null;
            const mid = cell.x + cell.w / 2, ink = fallback ? '#c9ccd2' : GROOVE, dot = (px: number, py: number, radius: number) => { const at = lean(px, py); return <circle key={`${k}-${py}`} cx={at.x} cy={at.y} r={radius} fill={ink} />; };
            if (cell.kind === 'percent') return [line(...slash(cell), k, ink), dot(cell.x + PCT * size, PCT * size, PCT * size * 0.9), dot(cell.x + cell.w - PCT * size, size - PCT * size, PCT * size * 0.9)];
            return (cell.kind === 'colon' ? [size * 0.3, size * 0.72] : [size - r]).map((y) => dot(mid, y, r));
          })}
        </svg>
      )}
      {!fallback && <canvas ref={canvas} width={0} height={0} style={canvasStyle(bleed)} />}
    </span>
  );
}

/** A number as moulds of seven channels. When it changes, metal runs out of the channels it leaves and into the ones it needs. */
export function LiquidDigits({ value, format, locales = 'en-US', size = 72, places = 0, mould = true, flowing = true, material, className = '', style, ...rest }: LiquidDigitsProps) {
  useKitStyles();
  const text = new Intl.NumberFormat(locales, format).format(value), chars = [...text.padStart(places, '\u2007')];
  // Runs of what the moulds can show, of four numerals at the most each, cut from the right. Anything else is plain text between them.
  const runs: Array<{ metal: boolean; chars: string[] }> = [];
  let held = 0;
  for (let i = chars.length - 1; i >= 0; i--) {
    const kind = kindOf(chars[i]), metal = kind !== null;
    if (runs.length === 0 || runs[0].metal !== metal || (kind === 'numeral' && held === 4)) { runs.unshift({ metal, chars: [] }); held = 0; }
    runs[0].chars.unshift(chars[i]);
    if (kind === 'numeral') held++;
  }
  return (
    <span {...rest} className={`lm ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.15, height: size, flex: 'none', verticalAlign: 'baseline', ...style }}>
      <span className="lm-sr">{text}</span>
      {runs.map((run, i) => (run.metal
        ? <Mould key={runs.length - i} chars={run.chars} size={size} mould={mould} flowing={flowing} material={material} />
        : <span key={runs.length - i} aria-hidden="true" style={{ fontSize: size * 0.86, fontWeight: 600, lineHeight: 1 }}>{run.chars.join('')}</span>))}
    </span>
  );
}
