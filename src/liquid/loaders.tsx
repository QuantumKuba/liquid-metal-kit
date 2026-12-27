/** Loaders: metal that keeps moving while there is no number, a vessel that fills when there is one, and numerals of metal. */
import { useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { canvasStyle, clamp01, CSS_METAL } from './components';
import { LiquidCounter } from './controls';
import { disc, Metal, solid, useKitStyles, useOnce } from './parts';
import { buildSdf } from './sdf';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidBody, type LiquidSurface } from './surface';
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
  /** Font of the numerals, as in CSS and without a size, such as `700 Inter`. */
  font?: string;
  flowing?: boolean;
  material?: LiquidMaterialProp;
}

/** A number cast in metal. When it changes, the old numerals melt into the new ones. */
export function LiquidDigits({ value, format, locales = 'en-US', size = 72, font = '700 Inter, system-ui, sans-serif', flowing = true, material, className = '', style, ...rest }: LiquidDigitsProps) {
  useKitStyles();
  const text = new Intl.NumberFormat(locales, format).format(value);
  const host = useRef<HTMLSpanElement>(null), canvas = useRef<HTMLCanvasElement>(null), bleed = Math.ceil(size * 0.14);
  const cut = /^(.*?)\s*([^\d\s].*)$/.exec(font), css = `${cut?.[1] || 700} ${size}px ${cut?.[2] ?? 'system-ui'}`;
  const [box, setBox] = useState({ w: size * 0.62 * text.length, h: size * 0.8, asc: size * 0.74 });
  type Field = NonNullable<ReturnType<typeof buildSdf>>;
  const p = useOnce(() => ({ melt: new Spring(1, 24, 7.5), key: '', text: '', prev: '', from: null as Field | null, to: null as Field | null, now: null as Float32Array | null, flip: [null, null] as Array<Float32Array | null>, turn: 0 }));
  const cast = (s: LiquidSurface) => {
    const key = `${text}|${css}|${s.width}x${s.height}`;
    if (key === p.key) return;
    p.key = key;
    const field = (what: string) => buildSdf(s.width, s.height, (ctx) => {
      ctx.font = css; ctx.textAlign = 'center';
      ctx.fillText(what, s.width / 2, bleed + box.asc);
    }, 3);
    const to = field(text);
    if (p.text !== text) {
      // From what is on screen this moment when it fits, else from the old numerals drawn at this size.
      const now = p.now && to && p.now.length === to.data.length ? { ...to, data: p.now.slice() } : null;
      p.prev = p.text; p.text = text;
      p.from = p.prev === '' || prefersReducedMotion() ? null : now ?? field(p.prev);
      p.melt.snap(0); p.melt.target = 1;
    } else if (p.from) p.from = field(p.prev); // The box took its new width in the middle of a melt: the same melt, drawn again at this size.
    p.to = to;
    s.wake();
  };
  const { surface, fallback } = useLiquidSurface(host, canvas, {
    material, flowing, bleed, onResize: cast,
    step: (dt, s) => {
      s.shape.bevel = size * 0.085;
      s.shape.pattern = size * 0.9;
      const melting = p.from !== null && p.melt.step(dt, 0.004);
      if (!melting || !p.from || !p.to || p.from.data.length !== p.to.data.length) { p.from = null; p.now = null; s.shape.sdf = p.to; return false; }
      // Halfway between two shapes of distance is a shape that is half of each: the numerals flow into one another.
      const k = p.melt.value, a = p.from.data, b = p.to.data;
      // Two sheets in turn: the surface sends a field to the screen again only when it is another one.
      let out = p.flip[p.turn];
      if (!out || out.length !== b.length) out = p.flip[p.turn] = new Float32Array(b.length);
      // On the way the metal runs together: the numerals swell into one soft piece, then draw back into the new ones.
      const soft = size * 0.06 * Math.sin(Math.PI * Math.max(0, Math.min(1, k)));
      for (let i = 0; i < b.length; i++) out[i] = a[i] + (b[i] - a[i]) * k - soft;
      p.turn = 1 - p.turn;
      p.now = out;
      s.shape.sdf = { ...p.to, data: out };
      return true;
    },
  });
  // The box follows the numerals. Measured with the font the page really has, once it has loaded.
  useIsoLayoutEffect(() => {
    const measure = () => {
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) return;
      ctx.font = css;
      const asc = ctx.measureText('0123456789').actualBoundingBoxAscent, w = Math.ceil(ctx.measureText(text).width), h = Math.ceil(asc + size * 0.06);
      setBox((old) => (old.w === w && old.h === h && old.asc === asc ? old : { w, h, asc }));
    };
    measure();
    document.fonts?.load(css, text).then(measure, () => {});
  }, [text, css, size]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: cast again when what it says or how it is set changes
  useEffect(() => { if (surface.current) cast(surface.current); }, [text, css, box]);
  return (
    <span {...rest} ref={host} className={`lm ${className}`} style={{ display: 'inline-block', width: box.w, height: box.h, flex: 'none', verticalAlign: 'baseline', ...style }}>
      <span className="lm-sr">{text}</span>
      {fallback
        ? <span aria-hidden="true" style={{ font: css, lineHeight: `${box.h}px`, whiteSpace: 'nowrap', background: CSS_METAL, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{text}</span>
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(bleed)} />}
    </span>
  );
}
