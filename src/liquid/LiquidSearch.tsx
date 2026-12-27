import { useCallback, useEffect, useRef, useState, type FormHTMLAttributes, type ReactNode } from 'react';
import { canvasStyle, clamp01, CSS_METAL, ringMask, TAU } from './components';
import { Spring } from './spring';
import { prefersReducedMotion } from './surface';
import { useLiquidSurface, type LiquidMaterialProp } from './useLiquidSurface';

export interface LiquidSearchProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onChange' | 'children'> {
  value: string;
  onChange: (value: string) => void;
  /** Called on Enter. */
  onSearch?: (value: string) => void;
  /** Turns the magnifying glass into a spinner until results are in. */
  searching?: boolean;
  /** Accessible name. */
  label: string;
  placeholder?: string;
  material?: LiquidMaterialProp;
  height?: number;
  radius?: number;
  /** Shown at the right while the field is empty, such as a shortcut hint. */
  hint?: ReactNode;
}

/** Where the handle of a magnifying glass points: lower right, clockwise from the top. */
const HANDLE = TAU * 0.375;
/** Scripts the caret measurement can't follow; these keep the browser's own caret. */
const RIGHT_TO_LEFT = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/;

/**
 * Search field drawn as one body of metal. On focus the magnifying glass sheds
 * a drop that lands in the text and becomes the caret; on blur the glass takes
 * it back. While searching, the handle curls in and orbits the lens.
 */
export function LiquidSearch({
  value, onChange, onSearch, searching = false, label, placeholder, material,
  height = 52, radius = 12, hint, style, ...rest
}: LiquidSearchProps) {
  const host = useRef<HTMLFormElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const input = useRef<HTMLInputElement>(null), mirror = useRef<HTMLSpanElement>(null);
  const [focused, setFocused] = useState(false);
  const [hover, setHover] = useState(false);
  const nativeCaret = RIGHT_TO_LEFT.test(value);
  const lens = height * 0.155, cx = height * 0.5, cy = height * 0.47, textX = Math.round(height * 0.98);

  const p = useRef({
    angle: new Spring(HANDLE, 120, 10),
    /** Handle length: 1 is a magnifying glass, 0 is a bead on the ring. */
    handle: new Spring(1, 190, 12),
    /** How far the lens has opened into a spinner arc. */
    open: new Spring(0, 90, 15),
    lookX: new Spring(0, 130, 12), lookY: new Spring(0, 130, 12),
    rim: new Spring(1, 120, 16),
    lead: new Spring(cx, 420, 32), trail: new Spring(cx, 170, 21),
    /** 0 = the drop is inside the glass, 1 = it stands as a caret. */
    drop: new Spring(0, 170, 19),
    swell: new Spring(0, 150, 11),
    wave: { distance: -1, height: 0 }, caret: textX, out: false, hidden: false, idle: 0, orbiting: false,
  }).current;

  const { surface, fallback } = useLiquidSurface(host, canvas, {
    material, flowing: focused || hover || searching,
    step: (dt, s) => {
      const still = prefersReducedMotion();
      let moving = false;
      const run = (spring: Spring, eps = 0.01) => { if (spring.step(dt, eps)) moving = true; return spring.value; };

      // ── glass ⇄ spinner ──
      if (searching && !still) {
        p.orbiting = true;
        p.angle.value += dt * 7.2;
        p.angle.velocity = 7.2;
        moving = true;
      } else if (p.orbiting) {
        // Come round to the resting angle in the direction it was already turning.
        p.orbiting = false;
        p.angle.target = HANDLE + Math.ceil((p.angle.value - HANDLE + 0.6) / TAU) * TAU;
      }
      if (!searching || still) {
        run(p.angle, 0.001);
        if (p.angle.value === p.angle.target && p.angle.target !== HANDLE) p.angle.snap(HANDLE);
      }
      p.handle.target = searching ? 0 : 1;
      p.open.target = searching ? 1 : 0;
      const handle = Math.max(0, run(p.handle, 0.002)), open = clamp01(run(p.open, 0.001));
      const lx = cx + run(p.lookX), ly = cy + run(p.lookY), a = p.angle.value;
      const stroke = lens * 0.4;
      const gap = open * TAU * 0.42;
      s.shape.arc = { x: lx, y: ly, radius: lens, thickness: stroke, start: a + gap, sweep: TAU - gap };
      const dx = Math.sin(a), dy = -Math.cos(a), from = lens, to = lens * (1 + 1.25 * handle);
      s.shape.strokes = [{ x1: lx + dx * from, y1: ly + dy * from, x2: lx + dx * to, y2: ly + dy * to, radius: stroke * (0.62 + 0.28 * open) }];

      // ── the drop that becomes the caret ──
      p.drop.target = p.out ? 1 : 0;
      p.lead.target = p.trail.target = p.out ? p.caret + 1.5 : lx + lens * 0.7;
      const lead = run(p.lead), trail = run(p.trail), drop = clamp01(run(p.drop, 0.002));
      s.shape.bodies = [];
      if (drop > 0.01 && !(p.out && p.hidden)) {
        const stretch = Math.abs(lead - trail), t = clamp01(stretch / 26);
        const settled = drop * (1 - t);
        p.idle += dt;
        // At rest it breathes instead of blinking.
        const breath = p.idle > 0.7 && !still ? 0.88 + 0.12 * Math.cos((p.idle - 0.7) * 3.2) : 1;
        const full = height * 0.4;
        // A round bead on its way out of the glass; between letters it only flattens a little.
        const bead = height * (drop > 0.97 ? 0.1 : 0.15) * Math.min(1, drop * 2.5);
        const h = bead + (full * breath - bead) * settled, w = bead + (3 - bead) * settled;
        // Text sits on the field's centre line, the glass a little above it.
        const y = ly + (height / 2 - ly) * drop;
        s.shape.bodies.push({ x: lead, y, w, h, radius: w / 2 });
        if (stretch > 0.5) {
          const tail = h * (1 - 0.45 * t);
          s.shape.bodies.push({ x: (lead + trail) / 2, y, w: stretch + w, h: Math.max(1.6, tail * (1 - 0.6 * t)), radius: tail / 2 });
        }
      }
      s.shape.merge = height * 0.1;

      // ── frame ──
      p.rim.target = focused ? 2 : 1.25;
      s.shape.frame = { x: s.width / 2, y: s.height / 2, w: s.width, h: s.height, radius, thickness: run(p.rim) };
      if (p.wave.distance >= 0) {
        if (still) p.wave.distance = -1;
        else {
          p.wave.distance += dt * Math.max(640, s.width * 1.5);
          if (p.wave.distance > s.width + 120) p.wave.distance = -1;
          else moving = true;
        }
      }
      const travel = clamp01(p.wave.distance / s.width);
      s.shape.wave = p.wave.distance >= 0 ? { x: cx, y: height / 2, distance: p.wave.distance, height: p.wave.height * (1 - 0.45 * travel) } : null;
      s.shape.swell = { x: lead, height: Math.max(0, run(p.swell)), spread: 20 };
      s.shape.bevel = stroke * 0.75;
      s.shape.pattern = height * 1.1;
      return moving || (p.out && !still);
    },
  });

  const sendWave = useCallback((h: number) => { p.wave.distance = 0; p.wave.height = h; surface.current?.wake(); }, [p, surface]);

  /** Read where the browser would draw its caret. */
  const track = useCallback(() => {
    const el = input.current, m = mirror.current;
    if (!el || !m) return;
    const end = el.selectionEnd ?? el.value.length;
    m.textContent = el.value.slice(0, end);
    const x = Math.min(el.clientWidth + textX, textX + m.offsetWidth - el.scrollLeft) + 0.5;
    p.hidden = el.selectionStart !== el.selectionEnd || x < textX - 2;
    if (Math.abs(x - p.caret) > 0.1) p.idle = 0;
    p.caret = x;
    surface.current?.wake();
  }, [p, surface, textX]);

  useEffect(() => {
    if (!focused) return;
    // selectionchange covers clicks, arrow keys, drag selection and undo alike.
    document.addEventListener('selectionchange', track);
    const el = input.current;
    el?.addEventListener('scroll', track);
    return () => { document.removeEventListener('selectionchange', track); el?.removeEventListener('scroll', track); };
  }, [focused, track]);

  const previous = useRef(value);
  useEffect(() => {
    if (previous.current !== value) {
      // Each keystroke lands: the frame gathers towards the caret and the glass swings.
      const grew = value.length > previous.current.length;
      previous.current = value;
      if (!prefersReducedMotion()) {
        p.swell.velocity = Math.min(42, p.swell.velocity + 26);
        if (!searching) p.angle.velocity += grew ? 2.2 : -2.2;
      }
    }
    track();
  }, [value, track, p, searching]);

  const wasSearching = useRef(searching);
  useEffect(() => {
    if (wasSearching.current && !searching) sendWave(2);
    wasSearching.current = searching;
  }, [searching, sendWave]);

  const metalCaret = !fallback && !nativeCaret;
  useEffect(() => { p.out = focused && metalCaret; surface.current?.wake(); }, [focused, metalCaret, p, surface]);

  return (
    <form role="search" aria-label={label} {...rest} ref={host}
      onSubmit={(e) => { e.preventDefault(); sendWave(4.5); onSearch?.(value); }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => { setHover(false); p.lookX.target = 0; p.lookY.target = 0; surface.current?.wake(); }}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch' || prefersReducedMotion()) return;
        // The glass leans towards the pointer.
        const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left - cx, y = e.clientY - r.top - cy;
        const l = Math.hypot(x, y) || 1, reach = height * 0.05 * Math.min(1, l / 30);
        p.lookX.target = (x / l) * reach; p.lookY.target = (y / l) * reach;
      }}
      style={{ position: 'relative', height, borderRadius: radius, display: 'flex', alignItems: 'center', ...style }}>
      <input ref={input} type="text" role="searchbox" inputMode="search" enterKeyHint="search" aria-label={label} aria-busy={searching}
        autoComplete="off" spellCheck={false} placeholder={placeholder} value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => { setFocused(true); track(); sendWave(3.5); }}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => { if (e.key === 'Escape' && value && !e.nativeEvent.isComposing) { e.preventDefault(); onChange(''); } }}
        style={{ flex: 1, minWidth: 0, height: '100%', margin: `0 0 0 ${textX}px`, padding: 0, border: 0, outline: 0, background: 'none',
          color: 'inherit', font: 'inherit', letterSpacing: 'inherit', caretColor: metalCaret ? 'transparent' : undefined }} />
      <span ref={mirror} aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, visibility: 'hidden', whiteSpace: 'pre', pointerEvents: 'none', maxWidth: 'none' }} />
      {value
        ? <button type="button" aria-label="Clear search" onPointerDown={(e) => e.preventDefault()} onClick={() => { onChange(''); input.current?.focus(); }}
            style={{ width: height, height, flex: 'none', padding: 0, border: 0, background: 'none', color: 'inherit', opacity: 0.6, cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
          </button>
        : hint !== undefined && <span aria-hidden="true" style={{ flex: 'none', padding: '0 16px', opacity: 0.6 }}>{hint}</span>}
      {fallback
        ? <>
            <span aria-hidden="true" style={{ position: 'absolute', inset: 0, borderRadius: radius, background: CSS_METAL, pointerEvents: 'none', ...ringMask(focused ? 2 : 1.25) }} />
            <svg aria-hidden="true" width={height} height={height} viewBox="0 0 52 52" style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
              <g fill="none" stroke="#c9ccd2" strokeWidth="3" strokeLinecap="round">
                <circle cx="26" cy="24.5" r="8" strokeDasharray={searching ? '30 21' : undefined} />
                {!searching && <path d="M32 30.5l6.5 6.5" />}
              </g>
            </svg>
          </>
        : <canvas ref={canvas} aria-hidden="true" width={0} height={0} style={canvasStyle(0)} />}
    </form>
  );
}
