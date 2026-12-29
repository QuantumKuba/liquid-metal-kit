import {
  useContext, useEffect, useId, useRef, useState, useSyncExternalStore,
  type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type InputHTMLAttributes, type PointerEvent, type ReactNode,
} from 'react';
import { clamp01, LiquidRing, type LiquidRingProps } from './components';
import { floodPage, type FloodPageOptions } from './page';
import { brushed, resolveMaterial } from './materials';
import { disc, Icon, ICONS, LiquidTravel, Metal, mix, onRim, panelFill, rim, solid, stepAll, stillPanel, stillRim, stillSolid, underMetal, useFixedMaterial, useHoldDrag, useKitStyles, useOnce, Words } from './parts';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidBody, type LiquidSurface } from './surface';
import { LiquidTheme, useIsoLayoutEffect, type LiquidMaterialProp } from './useLiquidSurface';

/** A page turn a control plays when it is done. `from` is the control itself, or the side the `wave` usually starts from. */
export type LiquidTurn = Pick<FloodPageOptions, 'change' | 'from' | 'wave'>;
export type LiquidSize = 'sm' | 'md' | 'lg' | 'xl';
const SLIDE = 'all .3s cubic-bezier(.2,.8,.2,1)';
const HEIGHT: Record<LiquidSize, number> = { sm: 32, md: 40, lg: 48, xl: 64 };
const FONT: Record<LiquidSize, number> = { sm: 13, md: 14, lg: 16, xl: 20 };

/** The metal as asked for, or its paler version where dark text sits on it. */
function useMetal(material: LiquidMaterialProp | undefined, pale: boolean): LiquidMaterialProp {
  const themed = useContext(LiquidTheme), m = material ?? themed;
  return useFixedMaterial(() => (pale ? brushed(resolveMaterial(m)) : m), [m, pale]);
}

/** Press, hover and drag as springs. */
function useTouch(pull: boolean, wake: () => void) {
  const p = useOnce(() => ({ press: new Spring(0, 420, 17), hover: new Spring(0, 220, 16), x: new Spring(0, 210, 11), y: new Spring(0, 210, 11), from: null as { x: number; y: number } | null, spin: 0 }));
  const release = () => { p.press.target = 0; p.x.target = 0; p.y.target = 0; p.from = null; wake(); };
  return {
    p,
    on: {
      onPointerEnter: (e: PointerEvent) => { if (e.pointerType !== 'touch') { p.hover.target = 1; wake(); } },
      onPointerLeave: () => { p.hover.target = 0; wake(); },
      onPointerDown: (e: PointerEvent<HTMLElement>) => {
        p.press.target = 1; p.from = { x: e.clientX, y: e.clientY };
        if (pull && e.pointerType !== 'touch') e.currentTarget.setPointerCapture(e.pointerId);
        wake();
      },
      onPointerMove: (e: PointerEvent) => {
        if (!pull || !p.from || prefersReducedMotion()) return;
        const soft = (d: number, lim: number) => lim * Math.tanh(d / 90);
        p.x.target = soft(e.clientX - p.from.x, 18); p.y.target = soft(e.clientY - p.from.y, 12);
        wake();
      },
      onPointerUp: release, onPointerCancel: release, onLostPointerCapture: release,
    },
  };
}

// ─── Button ──────────────────────────────────────────────────────────────

export interface LiquidButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  /** Return a promise and the button shows it is busy, and ignores presses, until it settles. */
  onClick?: (e: React.MouseEvent<HTMLElement>) => unknown;
  /** `solid` metal, or a metal `outline`. */
  variant?: 'solid' | 'outline';
  size?: LiquidSize;
  radius?: number;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  /** Hold and drag: the metal stretches after the pointer and swings back. */
  pull?: boolean;
  /** Renders a link instead. */
  href?: string;
  material?: LiquidMaterialProp;
}

/** A button with weight: it sinks under a press, stretches when dragged, and a bead runs round it while busy. */
export function LiquidButton({ children, onClick, variant = 'solid', size = 'md', radius = 10, icon, iconPosition = 'end', pull = true, href, material, style, className = '', disabled, type = 'button', ...rest }: LiquidButtonProps) {
  useKitStyles();
  const h = HEIGHT[size], bleed = 22, api = useRef<LiquidSurface | null>(null), label = useRef<HTMLSpanElement>(null);
  const [busy, setBusy] = useState(false);
  const live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  const { p, on } = useTouch(pull && !disabled, () => api.current?.wake());
  const bead = useOnce(() => new Spring(0, 150, 15));
  const metal = useMetal(material, variant === 'solid');
  const click = (e: React.MouseEvent<HTMLElement>) => {
    if (busy) { e.preventDefault(); return; }
    const r = onClick?.(e);
    if (r instanceof Promise) {
      setBusy(true);
      const end = () => { if (live.current) setBusy(false); };
      r.then(end, (err) => { end(); throw err; });
    }
  };
  const iconOnly = icon !== undefined && children === undefined;
  const shared = {
    ...on, onClick: click, className: `lm lm-btn ${className}`, 'data-solid': variant === 'solid' ? '' : undefined, 'aria-busy': busy || undefined,
    style: { height: h, minWidth: h, padding: iconOnly ? 0 : `0 ${Math.round(h * 0.4)}px`, fontSize: FONT[size], ['--lm-r' as string]: `${radius}px`, ...style } as CSSProperties,
  };
  const inside = (
    <>
      <Metal api={api} material={metal} bleed={bleed} flowing={!disabled} still={variant === 'solid' ? stillSolid(radius) : stillRim(radius)}
        step={(dt, s) => {
          bead.target = busy ? 1 : 0;
          const moving = stepAll(dt, [p.press, p.hover, p.x, p.y, bead], 0.004);
          const running = bead.value > 0.02 && !prefersReducedMotion();
          if (running) p.spin += dt * 0.6;
          const W = s.width - 2 * bleed, H = s.height - 2 * bleed, cx = s.width / 2, cy = s.height / 2;
          const x = p.x.value, y = p.y.value, far = Math.hypot(x, y), grow = p.hover.value * 1.5 - p.press.value * 3;
          const w = W + grow, hh = H + grow - Math.min(4, far * 0.16);
          const bodies: LiquidBody[] = [{ x: cx + x * 0.35, y: cy + y * 0.35, w: w - far * 0.4, h: hh, radius }];
          if (far > 0.4) bodies.push({ x: cx + x * 1.05, y: cy + y * 1.05, w: Math.max(hh * 0.6, w - far * 1.2), h: hh * (1 - far * 0.012), radius: radius + 3 });
          const r = 5 * clamp01(bead.value);
          if (r > 0.4) { const at = onRim(W, H, radius, p.spin); bodies.push(disc(cx + at.x, cy + at.y, r)); }
          const merge = Math.min(16, far * 1.2) + (r > 0.4 ? 9 : 0);
          if (variant === 'solid') solid(s, bodies, Math.min(9, H * 0.22), merge);
          else rim(s, bodies, 1.5, [1, 1, 1, 0.04 + 0.05 * clamp01(p.hover.value)], merge);
          if (label.current) label.current.style.transform = far > 0.05 || p.press.value > 0.01 ? `translate(${x * 0.6}px,${y * 0.6}px) scale(${1 - p.press.value * 0.025})` : '';
          return moving || running;
        }} />
      <span ref={label} className="lm-label">{iconPosition === 'start' && icon}{children}{iconPosition === 'end' && icon}</span>
    </>
  );
  if (href !== undefined && !disabled) return <a {...(rest as HTMLAttributes<HTMLAnchorElement>)} {...shared} href={href} draggable={false}>{inside}</a>;
  return <button {...rest} {...shared} type={type} disabled={disabled}>{inside}</button>;
}

// ─── Action button ───────────────────────────────────────────────────────

export interface LiquidActionButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode;
  /** Runs on press. Return a promise to stay busy until it settles. */
  onAction: () => unknown;
  onActionError?: (error: unknown) => void;
  pendingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  /** ms after a success before the drop splits off again. 0 stays done. */
  resetAfter?: number;
  /** Change it to return to the start. */
  resetKey?: unknown;
  icon?: ReactNode;
  size?: LiquidSize;
  /** Turn the page behind a flood of metal once the action succeeds. */
  flood?: LiquidTurn;
  material?: LiquidMaterialProp;
}

/** One async action. The arrow floats beside the button as a drop, and melts into it when pressed. */
export function LiquidActionButton({ children, onAction, onActionError, pendingLabel, successLabel, errorLabel, resetAfter = 2200, resetKey, icon, size = 'lg', flood, material, className = '', style, disabled, ...rest }: LiquidActionButtonProps) {
  useKitStyles();
  const h = HEIGHT[size], gap = 9, bleed = 22, api = useRef<LiquidSurface | null>(null), root = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const turn = useRef(0);
  const { p, on } = useTouch(false, () => api.current?.wake());
  const q = useOnce(() => ({ join: new Spring(0, 130, 13), bead: new Spring(0, 150, 15), pop: new Spring(0, 260, 9) }));
  const metal = useMetal(material, true), turnMetal = useMetal(material, false);
  useEffect(() => { turn.current++; setState('idle'); }, [resetKey]);
  useEffect(() => {
    if (state !== 'success' || resetAfter <= 0) return;
    const t = setTimeout(() => setState('idle'), resetAfter);
    return () => clearTimeout(t);
  }, [state, resetAfter]);
  const run = async () => {
    if (state === 'pending' || state === 'success') return;
    const mine = ++turn.current;
    setState('pending');
    const work = (async () => onAction())();
    const land = () => { if (mine === turn.current) { q.pop.velocity = 9; setState('success'); } };
    try {
      await work;
      land();
      if (flood) await floodPage({ ...flood, from: flood.from ?? (flood.wave ? undefined : root.current ?? 'top'), material: turnMetal });
    } catch (e) {
      if (mine === turn.current) setState('error');
      onActionError?.(e);
    }
  };
  const text = { idle: children, pending: pendingLabel ?? children, success: successLabel ?? children, error: errorLabel ?? children }[state];
  const merged = state === 'pending' || state === 'success';
  return (
    <button {...rest} {...on} ref={root} type="button" disabled={disabled} data-solid="" data-state={state} aria-busy={state === 'pending' || undefined} onClick={run}
      className={`lm lm-btn ${className}`} style={{ height: h, padding: `0 0 0 ${h * 0.45}px`, fontSize: FONT[size], ['--lm-r' as string]: `${h / 2}px`, ...style }}>
      <Metal api={api} material={metal} bleed={bleed} still={stillSolid(h)}
        step={(dt, s) => {
          q.join.target = merged ? 1 : 0; q.bead.target = state === 'pending' ? 1 : 0;
          const moving = stepAll(dt, [p.press, p.hover, q.join, q.bead, q.pop], 0.004);
          const running = q.bead.value > 0.02 && !prefersReducedMotion();
          const W = s.width - 2 * bleed, H = s.height - 2 * bleed, cy = s.height / 2, j = q.join.value;
          // The bead sets off from the round end, where the drop went in.
          if (running) p.spin += dt * 0.6; else p.spin = (W - H + Math.PI * H / 2) / (4 * (W - H) + 2 * Math.PI * H);
          const grow = q.pop.value * 9 - p.press.value * 3;
          const w = mix(W - H - gap, W, j) + grow, r = H / 2 + grow / 2;
          const reach = p.hover.value * 3 * (1 - clamp01(j));
          const bodies: LiquidBody[] = [{ x: bleed + w / 2 - grow / 2, y: cy, w, h: H + grow, radius: r }];
          if (j < 0.98) bodies.push(disc(bleed + W - H / 2 + reach, cy, r * mix(1, 0.8, clamp01(j))));
          const b = 5 * clamp01(q.bead.value);
          if (b > 0.4) { const at = onRim(W, H, H / 2, p.spin); bodies.push(disc(s.width / 2 + at.x, cy + at.y, b)); }
          solid(s, bodies, Math.min(10, H * 0.24), 4 + 20 * Math.max(0, Math.min(1, j) * 2.2 * (1.4 - j)) * (moving ? 1 : 0.3));
          return moving || running;
        }} />
      <span className="lm-label"><Words id={state}>{text}</Words></span>
      {/* Apart, the body ends before the drop. Merged, the icon sits by the label, so the button draws in. */}
      <span aria-hidden="true" style={{ flex: 'none', width: merged ? 0 : gap + h * 0.45, transition: SLIDE.replace('all', 'width') }} />
      <span className="lm-label" aria-hidden="true" style={{ width: h, height: h, transform: merged ? 'translateX(-2px)' : undefined, transition: SLIDE.replace('all', 'transform') }}>
        <span key={state === 'success' ? 1 : 0} className="lm-swap">{state === 'success' ? <Icon d={ICONS.check} size={18} draw /> : icon ?? <Icon d={ICONS.arrow} size={18} />}</span>
      </span>
      <span className="lm-sr" aria-live="polite">{text}</span>
    </button>
  );
}

// ─── Button group ────────────────────────────────────────────────────────

export interface LiquidButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Accessible name. */
  label: string;
  size?: LiquidSize;
  radius?: number;
  orientation?: 'horizontal' | 'vertical';
  material?: LiquidMaterialProp;
}

/** Related actions in one body. It swells under the pointer. Children are `LiquidButtonGroupItem`s. */
export function LiquidButtonGroup({ label, size = 'md', radius = 10, orientation = 'horizontal', material, children, style, className = '', ...rest }: LiquidButtonGroupProps) {
  useKitStyles();
  const bleed = 14, api = useRef<LiquidSurface | null>(null);
  const [at, setAt] = useState<HTMLElement | null>(null);
  const p = useOnce(() => ({ x: new Spring(0, 240, 22), y: new Spring(0, 240, 22), on: new Spring(0, 200, 15), press: new Spring(0, 420, 17) }));
  const find = (t: EventTarget) => (t as Element).closest<HTMLElement>('button:not(:disabled),a');
  const press = (v: number) => { p.press.target = v; api.current?.wake(); };
  return (
    <div {...rest} role="group" aria-label={label} className={`lm ${className}`}
      onPointerOver={(e) => e.pointerType !== 'touch' && setAt(find(e.target))} onPointerLeave={() => { setAt(null); press(0); }}
      onFocus={(e) => setAt(find(e.target))} onBlur={() => setAt(null)} onPointerDown={() => press(1)} onPointerUp={() => press(0)}
      style={{ display: 'inline-flex', flexDirection: orientation === 'vertical' ? 'column' : 'row', fontSize: FONT[size], ['--lm-item' as string]: `${HEIGHT[size]}px`, ['--lm-r' as string]: `${radius - 2}px`, borderRadius: radius, ...style }}>
      <Metal api={api} material={material} bleed={bleed} still={stillPanel(radius)}
        step={(dt, s) => {
          if (at) {
            const x = at.offsetLeft + at.offsetWidth / 2, y = at.offsetTop + at.offsetHeight / 2;
            if (p.on.value < 0.05) { p.x.snap(x); p.y.snap(y); }
            p.x.target = x; p.y.target = y;
          }
          p.on.target = at ? 1 : 0;
          const moving = stepAll(dt, [p.x, p.y, p.on, p.press], 0.004), on = Math.max(0, p.on.value - p.press.value * 0.8);
          const W = s.width - 2 * bleed, H = s.height - 2 * bleed;
          const bodies: LiquidBody[] = [{ x: s.width / 2, y: s.height / 2, w: W, h: H, radius }];
          if (at && on > 0.02) bodies.push({ x: p.x.value + bleed, y: p.y.value + bleed, w: at.offsetWidth * 0.8 + 5 * on, h: at.offsetHeight + 7 * on, radius: radius + 2 });
          rim(s, bodies, 1.5, panelFill(s.canvas.parentElement), 14 * clamp01(on));
          return moving;
        }} />
      {children}
    </div>
  );
}
export function LiquidButtonGroupItem({ children, style, type = 'button', ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} type={type} style={{ height: 'var(--lm-item)', minWidth: 'var(--lm-item)', padding: '0 14px', fontWeight: 550, ...style }}>
      <span className="lm-label">{children}</span>
    </button>
  );
}
export function LiquidButtonGroupSeparator() {
  return <span aria-hidden="true" style={{ position: 'relative', flex: '0 0 1px', alignSelf: 'stretch', margin: 9, marginInline: 0, background: 'var(--liquid-line)' }} />;
}

// ─── Badge ───────────────────────────────────────────────────────────────

export interface LiquidBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /** The text runs through the badge. It holds still under the pointer. */
  run?: boolean;
  /** Seconds for one pass. */
  seconds?: number;
  /** `solid` metal, or a metal `outline`. */
  variant?: 'solid' | 'outline';
  material?: LiquidMaterialProp;
}

/** A small label in metal. */
export function LiquidBadge({ children, run = false, seconds = 9, variant = 'outline', material, style, className = '', ...rest }: LiquidBadgeProps) {
  useKitStyles();
  const metal = useMetal(material, variant === 'solid'), bleed = 4;
  return (
    <span {...rest} data-solid={variant === 'solid' ? '' : undefined} className={`lm ${className}`} style={{ display: 'inline-flex', alignItems: 'center', height: 28, padding: run ? '0 4px' : '0 12px', width: run ? 170 : undefined, fontSize: 13, fontWeight: 550, borderRadius: 14, color: variant === 'solid' ? '#0b0d0e' : undefined, ['--lm-loop' as string]: `${seconds}s`, ...style }}>
      <Metal material={metal} bleed={bleed} still={variant === 'solid' ? stillSolid(14) : stillPanel(14)}
        step={(_, s) => {
          const h = s.height - 2 * bleed, b = [{ x: s.width / 2, y: s.height / 2, w: s.width - 2 * bleed, h, radius: h / 2 }];
          if (variant === 'solid') solid(s, b, 7, 0, 70); else rim(s, b, 1.5, panelFill(s.canvas.parentElement));
          return false;
        }} />
      {run
        ? <span className="lm-marquee" style={{ flex: 1 }}><span>{children}</span><span aria-hidden="true">{children}</span><span aria-hidden="true">{children}</span></span>
        : <span className="lm-label">{children}</span>}
    </span>
  );
}

// ─── Card ────────────────────────────────────────────────────────────────

/** A pane with a metal rim that leans to the pointer, and a light that follows it. */
export function LiquidCard({ children, className = '', style, radius = 14, ...rest }: LiquidRingProps) {
  useKitStyles();
  return (
    <LiquidRing {...rest} radius={radius} className={`lm lm-card ${className}`} style={{ padding: 24, background: 'var(--liquid-panel)', ...style }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--lm-x', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--lm-y', `${e.clientY - r.top}px`);
        rest.onPointerMove?.(e);
      }}>
      <span className="lm-shine" aria-hidden="true" />
      <div style={{ position: 'relative' }}>{children}</div>
    </LiquidRing>
  );
}

// ─── Counter ─────────────────────────────────────────────────────────────

export interface LiquidCounterProps extends HTMLAttributes<HTMLSpanElement> {
  value: number;
  format?: Intl.NumberFormatOptions;
  locales?: Intl.LocalesArgument;
}
const TEN = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** A number whose digits roll to their new value. */
export function LiquidCounter({ value, format, locales = 'en-US', className = '', ...rest }: LiquidCounterProps) {
  useKitStyles();
  const text = new Intl.NumberFormat(locales, format).format(value);
  const chars = [...text];
  return (
    <span {...rest} className={`lm lm-count ${className}`}>
      <span className="lm-sr">{text}</span>
      {/* Keyed from the right, so the ones stay the ones when the number gets longer. */}
      {chars.map((c, i) => (/\d/.test(c)
        ? <span key={chars.length - i} className="lm-digit" aria-hidden="true"><span style={{ transform: `translateY(${-1.2 * Number(c)}em)` }}>{TEN.map((n) => <span key={n}>{n}</span>)}</span></span>
        : <span key={chars.length - i} aria-hidden="true">{c}</span>))}
    </span>
  );
}

// ─── Checkbox ────────────────────────────────────────────────────────────

export interface LiquidCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  indeterminate?: boolean;
  /** Visible label. Without it, give an `aria-label`. */
  children?: ReactNode;
  size?: number;
  material?: LiquidMaterialProp;
}

/** A drop of metal wells up and fills the box; the mark is cut into it. */
export function LiquidCheckbox({ checked, onChange, indeterminate = false, children, size = 22, material, disabled, className = '', style, ...rest }: LiquidCheckboxProps) {
  useKitStyles();
  const bleed = 5, input = useRef<HTMLInputElement>(null), metal = useMetal(material, true);
  const on = checked || indeterminate;
  const p = useOnce(() => ({ fill: new Spring(on ? 1 : 0, 230, 15) }));
  useEffect(() => { if (input.current) input.current.indeterminate = indeterminate; }, [indeterminate]);
  return (
    <label className={`lm ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 32, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1, ...style }}>
      <span style={{ position: 'relative', width: size, height: size, flex: 'none', display: 'grid', placeItems: 'center', color: '#0b0d0e' }}>
        <Metal material={metal} bleed={bleed} flowing={on} still={on ? stillSolid(6) : stillRim(6)}
          step={(dt, s) => {
            p.fill.target = on ? 1 : 0;
            const moving = p.fill.step(dt, 0.004), v = Math.max(0, p.fill.value), c = s.width / 2;
            const w = size * v, r = mix(w / 2, size * 0.27, clamp01(v * v));
            s.shape.frame = { x: c, y: c, w: size, h: size, radius: size * 0.27, thickness: 1.5 };
            s.shape.frameMerge = 7 * clamp01(4 * v * (1 - v));
            solid(s, v > 0.03 ? [{ x: c, y: c, w, h: w, radius: r }] : [], size * 0.2, 0, 34);
            return moving;
          }} />
        <svg aria-hidden="true" width={size * 0.72} height={size * 0.72} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
          style={{ position: 'relative', strokeDasharray: 16, strokeDashoffset: on ? 0 : 16, opacity: on ? 1 : 0, transition: 'stroke-dashoffset .28s .08s,opacity .1s' }}>
          <path d={indeterminate ? ICONS.dash : ICONS.check} />
        </svg>
        <input {...rest} ref={input} type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)}
          style={{ position: 'absolute', inset: -6, width: 'calc(100% + 12px)', height: 'calc(100% + 12px)', margin: 0, opacity: 0, cursor: 'inherit' }}
          onFocus={(e) => { const b = e.currentTarget.parentElement; if (b && e.currentTarget.matches(':focus-visible')) b.style.cssText += 'outline:2px solid var(--liquid-ink);outline-offset:3px;border-radius:7px'; }}
          onBlur={(e) => { const b = e.currentTarget.parentElement; if (b) b.style.outline = 'none'; }} />
      </span>
      {children !== undefined && <span>{children}</span>}
    </label>
  );
}

// ─── Range slider ────────────────────────────────────────────────────────

export interface LiquidSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label: string;
  /** Show the label and the rolling value above the track. */
  showValue?: boolean;
  format?: Intl.NumberFormatOptions;
  name?: string;
  disabled?: boolean;
  material?: LiquidMaterialProp;
  className?: string;
  style?: CSSProperties;
}

/** The thumb is the bulging end of the metal in the track. Fast moves tear it off for a moment. */
export function LiquidSlider({ value, onChange, min = 0, max = 100, step = 1, label, showValue = true, format, name, disabled, material, className = '', style }: LiquidSliderProps) {
  useKitStyles();
  const bleed = 14, H = 28, bar = 6, api = useRef<LiquidSurface | null>(null);
  const at = clamp01((value - min) / Math.max(1e-9, max - min));
  const p = useOnce(() => ({ thumb: new Spring(at, 900, 52), body: new Spring(at, 120, 15), hold: new Spring(0, 260, 14) }));
  const hold = (v: number) => { p.hold.target = v; api.current?.wake(); };
  return (
    <div className={`lm ${className}`} style={{ opacity: disabled ? 0.45 : 1, ...style }}>
      {showValue && <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, fontSize: 14, fontWeight: 550 }}><span>{label}</span><LiquidCounter value={value} format={format} /></div>}
      <div style={{ position: 'relative', height: H, borderRadius: H }}>
        <span aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: (H - bar) / 2, height: bar, borderRadius: bar, background: 'rgba(128,132,140,.24)' }} />
        <Metal api={api} material={material} bleed={bleed} still={{ ...stillSolid(8), inset: 'auto', left: `calc(${at * 100}% - ${at * 20}px)`, top: 4, width: 20, height: 20 }}
          step={(dt, s) => {
            p.thumb.target = at; p.body.target = at;
            const moving = stepAll(dt, [p.thumb, p.body, p.hold], 0.0008);
            const W = s.width - 2 * bleed, cy = s.height / 2, r = 10 + 4 * p.hold.value, X = (v: number) => bleed + 10 + clamp01(v) * (W - 20);
            const x = X(p.thumb.value), tail = X(p.body.value), lag = Math.abs(x - tail), squash = Math.min(0.28, Math.abs(p.thumb.velocity) * 0.05);
            const end = Math.min(x, tail);
            const bodies: LiquidBody[] = [
              { x: (bleed + end) / 2, y: cy, w: Math.max(bar, end - bleed), h: bar, radius: bar / 2 },
              { x, y: cy, w: 2 * r * (1 + squash), h: 2 * r * (1 - squash), radius: r },
            ];
            if (lag > 3) bodies.push(disc(tail, cy, Math.min(r * 0.72, 3 + lag * 0.12)));
            solid(s, bodies, 8, 16, 70);
            return moving;
          }} />
        <input type="range" aria-label={label} name={name} min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange(Number(e.target.value))}
          onPointerDown={() => hold(1)} onPointerUp={() => hold(0)} onPointerCancel={() => hold(0)}
          onFocus={(e) => { const b = e.currentTarget.parentElement; if (b && e.currentTarget.matches(':focus-visible')) { hold(0.8); b.style.outline = '2px solid var(--liquid-ink)'; b.style.outlineOffset = '3px'; } }}
          onBlur={(e) => { const b = e.currentTarget.parentElement; hold(0); if (b) b.style.outline = b.style.outlineOffset = ''; }}
          style={{ position: 'absolute', inset: '-8px 0', width: '100%', height: H + 16, margin: 0, opacity: 0, cursor: disabled ? 'not-allowed' : 'grab', touchAction: 'pan-y' }} />
      </div>
    </div>
  );
}

// ─── Slide to confirm ────────────────────────────────────────────────────

export interface LiquidSlideToConfirmProps {
  /** The instruction, also the slider's name: "Slide to delete everything". */
  children: string;
  /** Runs once it is confirmed. Return a promise to stay busy until it settles. */
  onConfirm: () => unknown;
  onConfirmError?: (error: unknown) => void;
  pendingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  /** Share of the track after which letting go confirms. */
  threshold?: number;
  /** ms after a success before it opens again. 0 stays confirmed. */
  resetAfter?: number;
  /** Turn the page behind a flood of metal, or a wave, once it is confirmed. */
  flood?: LiquidTurn;
  disabled?: boolean;
  material?: LiquidMaterialProp;
  className?: string;
  style?: CSSProperties;
}

/** Pull the drop to the end and the metal behind it fills the track. Let go early and it runs back. */
export function LiquidSlideToConfirm({ children, onConfirm, onConfirmError, pendingLabel = 'Working', successLabel = 'Done', errorLabel = 'That did not work. Slide again', threshold = 0.9, resetAfter = 2400, flood, disabled, material, className = '', style }: LiquidSlideToConfirmProps) {
  useKitStyles();
  const H = 56, pad = 5, bleed = 6, root = useRef<HTMLDivElement>(null), thumb = useRef<HTMLDivElement>(null), words = useRef<HTMLSpanElement>(null), api = useRef<LiquidSurface | null>(null);
  const [state, setState] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [at, setAt] = useState(0);
  const drag = useRef<{ x: number; from: number } | null>(null), live = useRef(true);
  const p = useOnce(() => ({ x: new Spring(0, 340, 25), tail: new Spring(0, 120, 15), full: new Spring(0, 130, 13), t: 0 }));
  const metal = useMetal(material, true), turnMetal = useMetal(material, false);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);
  useEffect(() => {
    if (state !== 'success' || resetAfter <= 0) return;
    const t = setTimeout(() => { setState('idle'); setAt(0); }, resetAfter);
    return () => clearTimeout(t);
  }, [state, resetAfter]);
  const locked = disabled || state === 'pending' || state === 'success';
  const confirm = async () => {
    drag.current = null;
    setAt(1); setState('pending');
    try {
      await onConfirm();
      if (live.current) setState('success');
      if (flood) await floodPage({ ...flood, from: flood.from ?? (flood.wave ? undefined : thumb.current ?? 'top'), material: turnMetal });
    } catch (e) {
      if (live.current) { setState('error'); setAt(0); }
      onConfirmError?.(e);
    }
  };
  const travel = () => Math.max(1, (root.current?.offsetWidth ?? 1) - H);
  const text = { idle: children, pending: pendingLabel, success: successLabel, error: errorLabel }[state];
  const done = state === 'pending' || state === 'success';
  return (
    <div ref={root} className={`lm ${className}`} style={{ height: H, borderRadius: H, background: 'rgba(128,132,140,.16)', opacity: disabled ? 0.45 : 1, userSelect: 'none', fontWeight: 550, ...style }}>
      <Metal api={api} material={metal} bleed={bleed} still={{ ...stillSolid(H), right: `calc(${(1 - at) * 100}% - ${(1 - at) * H}px)` }}
        step={(dt, s) => {
          p.x.target = at; p.tail.target = done ? 0 : at; p.full.target = done ? 1 : 0;
          if (drag.current) p.x.snap(at);
          const moving = stepAll(dt, [p.x, p.tail, p.full], 0.0008);
          const W = s.width - 2 * bleed, T = W - H, r = H / 2 - pad, cy = s.height / 2, x = bleed + H / 2 + Math.max(-0.02, Math.min(1.01, p.x.value)) * T;
          const start = bleed + pad, full = clamp01(p.full.value);
          const h = mix(2 * r * 0.62, 2 * r, full) * clamp01((x - start - r) / 26);
          const bodies = [disc(x, cy, r)];
          if (h > 1) bodies.push({ x: (start + x + r * full) / 2, y: cy + (1 - full) * Math.sin(p.x.value * 14) * 1.2, w: x - start + r * full, h, radius: h / 2 });
          solid(s, bodies, 11, 26 * (1 - full * 0.8), 90);
          if (thumb.current) thumb.current.style.transform = `translateX(${x - bleed - H / 2}px)`;
          if (words.current) words.current.style.opacity = done ? '1' : String(clamp01(1 - p.x.value * 2.2));
          return moving;
        }} />
      <span ref={words} aria-live="polite" style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', paddingInline: H, textAlign: 'center', pointerEvents: 'none', color: done ? '#0b0d0e' : undefined }}>{text}</span>
      <div ref={thumb} role="slider" tabIndex={disabled ? -1 : 0} aria-label={children} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(at * 100)} aria-valuetext={text} aria-disabled={locked || undefined}
        style={{ position: 'absolute', left: 0, top: 0, width: H, height: H, display: 'grid', placeItems: 'center', color: '#0b0d0e', cursor: locked ? 'default' : 'grab', touchAction: 'pan-y', opacity: 1, ['--lm-r' as string]: '50%' }}
        onPointerDown={(e) => { if (!locked) { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, from: at }; } }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const v = clamp01(drag.current.from + (e.clientX - drag.current.x) / travel());
          setAt(v);
          if (v >= 1) void confirm();
        }}
        onPointerUp={() => { if (!drag.current) return; if (at >= threshold) void confirm(); else { drag.current = null; setAt(0); } }}
        onPointerCancel={() => { if (drag.current) { drag.current = null; setAt(0); } }}
        onKeyDown={(e) => {
          if (locked) return;
          const to = { ArrowRight: at + 0.2, ArrowUp: at + 0.2, ArrowLeft: at - 0.2, ArrowDown: at - 0.2, Home: 0, End: 1 }[e.key];
          if (to === undefined) return;
          e.preventDefault();
          if (to >= 0.999) void confirm(); else setAt(clamp01(to));
        }}
        onBlur={() => { if (!locked && !drag.current) setAt(0); }}>
        <Icon d={state === 'success' ? ICONS.check : ICONS.right} size={20} />
      </div>
    </div>
  );
}

// ─── Input ───────────────────────────────────────────────────────────────

export interface LiquidInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size' | 'value'> {
  value: string;
  onChange: (value: string) => void;
  label: string;
  hideLabel?: boolean;
  /** Message under the field. Setting it shakes the field once. */
  error?: string;
  /** Inside the field, before and after the text. */
  start?: ReactNode;
  end?: ReactNode;
  clearable?: boolean;
  clearLabel?: string;
  size?: LiquidSize;
  radius?: number;
  material?: LiquidMaterialProp;
}

/** A text field. While it holds text, a drop pinches off its end: press it to clear. */
export function LiquidInput({ value, onChange, label, hideLabel, error, start, end, clearable = true, clearLabel = 'Clear', size = 'lg', radius = 10, material, className = '', style, id, disabled, onFocus, onBlur, ...rest }: LiquidInputProps) {
  useKitStyles();
  const own = useId(), field = id ?? own, h = HEIGHT[size], gap = 8, bleed = 12;
  const input = useRef<HTMLInputElement>(null), box = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(false);
  const split = clearable && value !== '' && !disabled;
  const p = useOnce(() => ({ off: new Spring(split ? 1 : 0, 150, 13), focus: new Spring(0, 200, 18) }));
  useEffect(() => {
    const el = box.current;
    if (!error || !el) return;
    el.classList.remove('lm-shake'); void el.offsetWidth; el.classList.add('lm-shake');
  }, [error]);
  return (
    <div className={`lm ${className}`} style={style}>
      <label htmlFor={field} className={hideLabel ? 'lm-sr' : undefined} style={hideLabel ? undefined : { display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 550 }}>{label}</label>
      <div ref={box} style={{ position: 'relative', height: h, borderRadius: radius, opacity: disabled ? 0.45 : 1 }}>
        <Metal material={material} bleed={bleed} flowing={focus} still={stillPanel(radius)}
          step={(dt, s) => {
            p.off.target = split ? 1 : 0; p.focus.target = focus ? 1 : 0;
            const moving = stepAll(dt, [p.off, p.focus], 0.003), v = p.off.value, W = s.width - 2 * bleed, H = s.height - 2 * bleed, cy = s.height / 2;
            const w = W - (H + gap) * v, bodies: LiquidBody[] = [{ x: bleed + w / 2, y: cy, w, h: H, radius }];
            if (v > 0.02) bodies.push({ x: bleed + W - H / 2 - (1 - v) * 6, y: cy, w: H * mix(0.7, 1, v), h: H * mix(0.7, 1, v), radius: mix(H / 2, radius, clamp01(v * v)) });
            rim(s, bodies, 1.25 + 0.75 * p.focus.value, panelFill(s.canvas.parentElement), 20 * clamp01(1.25 - v));
            return moving;
          }} />
        <div className="lm-field" style={{ position: 'relative', height: '100%', padding: `0 ${split ? h + gap + 12 : 14}px 0 14px`, transition: 'padding .2s' }}>
          {start !== undefined && <span style={{ color: 'var(--liquid-soft)', display: 'inline-flex' }}>{start}</span>}
          <input {...rest} ref={input} id={field} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={error ? `${field}-e` : undefined}
            onFocus={(e) => { setFocus(true); onFocus?.(e); }} onBlur={(e) => { setFocus(false); onBlur?.(e); }} />
          {end !== undefined && <span style={{ color: 'var(--liquid-soft)' }}>{end}</span>}
        </div>
        <button type="button" aria-label={clearLabel} tabIndex={split ? 0 : -1} aria-hidden={split ? undefined : true} onClick={() => { onChange(''); input.current?.focus(); }}
          style={{ position: 'absolute', right: 0, top: 0, width: h, height: h, display: 'grid', placeItems: 'center', opacity: split ? 1 : 0, pointerEvents: split ? 'auto' : 'none', transition: 'opacity .18s' }}><Icon d={ICONS.cross} /></button>
      </div>
      {error && <div id={`${field}-e`} role="alert" className="lm-error">{error}</div>}
    </div>
  );
}

// ─── Tabs ────────────────────────────────────────────────────────────────

export interface LiquidTabsProps<T extends string> extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: ReadonlyArray<{ value: T; label: ReactNode; icon?: ReactNode }>;
  value: T;
  onChange: (value: T) => void;
  label: string;
  /** Side by side, or stacked. */
  orientation?: 'horizontal' | 'vertical';
  /** Height of an option. Left out, your own CSS decides. */
  size?: LiquidSize;
  /** Submits the value under this name. */
  name?: string;
  material?: LiquidMaterialProp;
  thickness?: number;
  radius?: number;
  /** Fill behind the selected label, RGBA 0..1. */
  fill?: readonly [number, number, number, number];
}

/** One-of-many choice. The metal frame pulls itself across. Hold it and it lifts, then drag it to another choice. */
export function LiquidTabs<T extends string>({ options, value, onChange, label, orientation = 'horizontal', size, name, material, thickness = 1.5, radius = 6, fill, className = '', style, onKeyDown, ...rest }: LiquidTabsProps<T>) {
  useKitStyles();
  const items = useRef<Array<HTMLButtonElement | null>>([]), api = useRef<LiquidSurface | null>(null);
  const [at, setAt] = useState<HTMLElement | null>(null);
  const index = Math.max(0, options.findIndex((o) => o.value === value)), vertical = orientation === 'vertical';
  const drag = useHoldDrag('[role=radio]', vertical, () => api.current?.wake());
  useIsoLayoutEffect(() => { setAt(items.current[index] ?? null); }, [index, options.length]);
  return (
    <div {...rest} {...drag.on} role="radiogroup" aria-label={label} aria-orientation={orientation} className={`lm lm-tabs ${className}`}
      style={{ ...(size ? { ['--lm-item' as string]: `${HEIGHT[size] - 4}px`, fontSize: FONT[size] } : null), ...style }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (d === 0) return;
        e.preventDefault();
        const n = (index + d + options.length) % options.length;
        onChange(options[n].value);
        items.current[n]?.focus();
      }}>
      <LiquidTravel at={at} api={api} hold={drag.hold} material={material} radius={radius} thickness={thickness} fill={fill} onMove={(x, y, lift) => underMetal(items.current, vertical, x, y, lift)} />
      {options.map((o, i) => (
        <button key={o.value} ref={(el) => { items.current[i] = el; }} type="button" role="radio" aria-checked={i === index}
          tabIndex={i === index ? 0 : -1} onClick={() => onChange(o.value)} style={{ ['--lm-r' as string]: `${radius}px`, fontSize: size ? 'inherit' : undefined }}>
          <span className="lm-label">{o.icon}{o.label}</span>
        </button>
      ))}
      {name !== undefined && <input type="hidden" name={name} value={value} />}
    </div>
  );
}

// ─── Tab bar ─────────────────────────────────────────────────────────────

export interface LiquidTabBarProps<T extends string> extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  items: ReadonlyArray<{ value: T; label: string; icon?: ReactNode; href?: string }>;
  value: T;
  onChange: (value: T) => void;
  label: string;
  material?: LiquidMaterialProp;
}

/** The main sections of an app in a floating bar. A slug of metal carries the current one. Hold it and drag to move between them. */
export function LiquidTabBar<T extends string>({ items, value, onChange, label, material, className = '', style, ...rest }: LiquidTabBarProps<T>) {
  useKitStyles();
  const [at, setAt] = useState<HTMLElement | null>(null), bleed = 6, r = 20, metal = useMetal(material, true), api = useRef<LiquidSurface | null>(null), tabs = useRef<Array<HTMLElement | null>>([]);
  const drag = useHoldDrag('button,a', false, () => api.current?.wake());
  return (
    <nav {...rest} {...drag.on} aria-label={label} className={`lm lm-bar ${className}`} style={{ display: 'flex', padding: 6, borderRadius: r, userSelect: 'none', WebkitUserSelect: 'none', touchAction: 'pan-y', ...style }}>
      <Metal material={material} bleed={bleed} still={stillPanel(r)}
        step={(_, s) => { rim(s, [{ x: s.width / 2, y: s.height / 2, w: s.width - 2 * bleed, h: s.height - 2 * bleed, radius: r }], 1.5, panelFill(s.canvas.parentElement)); return false; }} />
      <span style={{ position: 'absolute', inset: 0 }}><LiquidTravel at={at} api={api} hold={drag.hold} material={metal} radius={r - 6} solid onMove={(x, y, lift) => underMetal(tabs.current, false, x, y, lift, 0.06)} /></span>
      {items.map((it, i) => {
        const now = it.value === value;
        const same = {
          ref: (el: HTMLElement | null) => { tabs.current[i] = el; if (now && el && el !== at) setAt(el); }, 'aria-current': now ? ('page' as const) : undefined, onClick: () => onChange(it.value),
          style: { flex: '1 1 0', minWidth: 64, height: 54, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, fontSize: 12, fontWeight: 550, position: 'relative', ['--lm-r' as string]: `${r - 6}px` } as CSSProperties,
        };
        return it.href === undefined
          ? <button key={it.value} type="button" {...same}>{it.icon}<span>{it.label}</span></button>
          : <a key={it.value} href={it.href} {...same}>{it.icon}<span>{it.label}</span></a>;
      })}
    </nav>
  );
}

// ─── Carousel ────────────────────────────────────────────────────────────

export interface LiquidCarouselProps extends HTMLAttributes<HTMLElement> {
  label: string;
  children: ReactNode[];
  /** Width of a slide, any CSS length. */
  slideSize?: string;
  /** ms between slides. Adds a play button. */
  interval?: number;
  material?: LiquidMaterialProp;
}

/** Slides you drag, flick or step through. The marker under them stretches from dot to dot as you go. */
export function LiquidCarousel({ label, children, slideSize = 'min(72%, 320px)', interval, material, className = '', style, ...rest }: LiquidCarouselProps) {
  useKitStyles();
  const view = useRef<HTMLDivElement>(null), api = useRef<LiquidSurface | null>(null);
  const [now, setNow] = useState(0), [playing, setPlaying] = useState(false), n = children.length, dot = 20, bleed = 6;
  const p = useOnce(() => ({ at: 0, trail: new Spring(0, 120, 15) }));
  const drag = useRef<{ x: number; left: number; v: number; last: number } | null>(null);
  const slide = (i: number) => view.current?.children[i] as HTMLElement | undefined;
  const go = (i: number) => {
    const v = view.current, el = slide((i + n) % n);
    if (v && el) v.scrollTo({ left: el.offsetLeft - v.offsetLeft - (v.clientWidth - el.offsetWidth) / 2, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  const read = () => {
    const v = view.current, a = slide(0), b = slide(1);
    if (!v || !a) return;
    const pitch = b ? b.offsetLeft - a.offsetLeft : a.offsetWidth;
    const middle = v.scrollLeft + v.clientWidth / 2 - (a.offsetLeft - v.offsetLeft) - a.offsetWidth / 2;
    p.at = Math.max(0, Math.min(n - 1, middle / pitch));
    for (let i = 0; i < n; i++) {
      const el = slide(i), d = Math.min(1.5, Math.abs(i - p.at));
      if (el) { el.style.transform = prefersReducedMotion() ? '' : `scale(${1 - 0.07 * d})`; el.style.opacity = String(1 - 0.42 * Math.min(1, d)); }
    }
    setNow(Math.round(p.at));
    api.current?.wake();
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: measured again when the slides change
  useEffect(() => { read(); }, [n, slideSize]);
  useEffect(() => {
    if (!playing || !interval) return;
    const t = setInterval(() => go(Math.round(p.at) + 1), interval);
    return () => clearInterval(t);
  });
  const stop = () => setPlaying(false);
  return (
    <section {...rest} aria-roledescription="carousel" aria-label={label} className={`lm ${className}`} style={style}>
      <div ref={view} className="lm-slides" tabIndex={0} role="group" aria-label={`${label}, slides`} onScroll={read} style={{ paddingBlock: 6 }}
        onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); stop(); go(Math.max(0, Math.min(n - 1, now + d))); } }}
        onPointerDown={(e) => { stop(); if (e.pointerType === 'mouse' && view.current) drag.current = { x: e.clientX, left: view.current.scrollLeft, v: 0, last: e.clientX }; }}
        onPointerMove={(e) => {
          const d = drag.current, v = view.current;
          if (!d || !v) return;
          if (!v.dataset.drag && Math.abs(e.clientX - d.x) > 4) { v.dataset.drag = ''; v.setPointerCapture(e.pointerId); }
          if (v.dataset.drag === undefined) return;
          d.v = e.clientX - d.last; d.last = e.clientX;
          v.scrollLeft = d.left - (e.clientX - d.x);
        }}
        onPointerUp={() => {
          const d = drag.current, v = view.current;
          drag.current = null;
          if (!d || !v || v.dataset.drag === undefined) return;
          go(Math.max(0, Math.min(n - 1, Math.round(p.at - Math.max(-1, Math.min(1, d.v / 12))))));
          setTimeout(() => { delete v.dataset.drag; }, 350);
        }}>
        {children.map((c, i) => <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} style={{ width: slideSize, marginInlineStart: i === 0 ? `calc((100% - ${slideSize}) / 2)` : undefined, marginInlineEnd: i === n - 1 ? `calc((100% - ${slideSize}) / 2)` : undefined }}>{c}</div>)}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 16 }}>
        {interval !== undefined && <LiquidButton variant="outline" size="md" radius={20} material={material} aria-label={playing ? 'Pause' : 'Play'} icon={<Icon d={playing ? ICONS.pause : ICONS.play} />} onClick={() => setPlaying(!playing)} />}
        <LiquidButton variant="outline" radius={20} material={material} aria-label="Previous slide" disabled={now === 0} icon={<Icon d={ICONS.left} />} onClick={() => { stop(); go(now - 1); }} />
        <div style={{ position: 'relative', display: 'flex' }}>
          <Metal api={api} material={material} bleed={bleed} still={{ ...stillSolid(4), inset: 'auto', left: now * dot + 3, top: 16, width: 14, height: 8 }}
            step={(dt, s) => {
              p.trail.target = p.at;
              const moving = p.trail.step(dt, 0.002), X = (v: number) => bleed + dot / 2 + v * dot, a = X(p.at), b = X(p.trail.value), cy = s.height / 2;
              solid(s, [{ x: a, y: cy, w: 15, h: 9, radius: 4.5 }, disc(b, cy, 3.6), { x: (a + b) / 2, y: cy, w: Math.abs(a - b), h: 4, radius: 2 }], 4.5, 7, 40);
              return moving;
            }} />
          {children.map((_, i) => (
            <button key={i} type="button" aria-label={`Slide ${i + 1}`} aria-current={i === now || undefined} onClick={() => { stop(); go(i); }} style={{ width: dot, height: 40, display: 'grid', placeItems: 'center' }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: 'var(--liquid-soft)', opacity: i === now ? 0 : 0.5 }} />
            </button>
          ))}
        </div>
        <LiquidButton variant="outline" radius={20} material={material} aria-label="Next slide" disabled={now === n - 1} icon={<Icon d={ICONS.right} />} onClick={() => { stop(); go(now + 1); }} />
      </div>
    </section>
  );
}

// ─── Date reel ───────────────────────────────────────────────────────────

export interface LiquidDateReelProps {
  /** `YYYY-MM-DD`, `HH:MM`, or both joined by `T`, to match `mode`. */
  value: string;
  onChange: (value: string) => void;
  /** Which wheels it shows. */
  mode?: 'date' | 'time' | 'datetime';
  /** First and last year offered. */
  years?: readonly [number, number];
  /** Minutes between two entries. */
  minuteStep?: 1 | 5 | 10 | 15 | 30;
  locale?: string;
  label: string;
  /** Submits the value under this name. */
  name?: string;
  material?: LiquidMaterialProp;
  className?: string;
  style?: CSSProperties;
}
const two = (v: number) => String(v).padStart(2, '0');
const never = () => () => {};

function Reel({ label, options, index, onPick, spin }: { label: string; options: readonly string[]; index: number; onPick: (i: number) => void; spin: (speed: number) => void }) {
  const el = useRef<HTMLDivElement>(null), rest = useRef(0), last = useRef(0), want = useRef(index);
  const turn = () => {
    const v = el.current;
    if (!v) return;
    const at = v.scrollTop / 40, still = prefersReducedMotion();
    for (let i = Math.max(0, Math.floor(at) - 4); i < Math.min(options.length, at + 5); i++) {
      const d = i - at, c = v.children[i] as HTMLElement;
      c.style.transform = still ? '' : `rotateX(${-d * 21}deg) scale(${1 - 0.05 * Math.abs(d)})`;
    }
  };
  const to = (i: number, smooth: boolean) => el.current?.scrollTo({ top: i * 40, behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto' });
  // biome-ignore lint/correctness/useExhaustiveDependencies: follows the value, its row and the length only
  useEffect(() => { if (want.current !== index || Math.abs((el.current?.scrollTop ?? 0) - index * 40) > 1) { to(index, want.current !== index && last.current !== 0); want.current = index; } turn(); }, [index, options.length, options[index]]);
  useEffect(() => () => clearTimeout(rest.current), []);
  const pick = (i: number) => { const k = Math.max(0, Math.min(options.length - 1, i)); if (k !== index) { want.current = k; to(k, true); onPick(k); } };
  return (
    <div ref={el} className="lm-reel" role="spinbutton" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={options.length - 1} aria-valuenow={index} aria-valuetext={options[index]}
      onScroll={(e) => {
        const top = e.currentTarget.scrollTop;
        spin(top - last.current); last.current = top; turn();
        clearTimeout(rest.current);
        rest.current = window.setTimeout(() => { spin(0); const i = Math.max(0, Math.min(options.length - 1, Math.round(top / 40))); if (i !== index) { want.current = i; onPick(i); } }, 130);
      }}
      onKeyDown={(e) => {
        const k = { ArrowUp: index - 1, ArrowDown: index + 1, PageUp: index - 5, PageDown: index + 5, Home: 0, End: options.length - 1 }[e.key];
        if (k !== undefined) { e.preventDefault(); pick(k); }
      }}
      onClick={(e) => { const i = [...e.currentTarget.children].indexOf(e.target as Element); if (i >= 0) pick(i); }}>
      {options.map((o, i) => <div key={o} data-on={i === index ? '' : undefined}>{o}</div>)}
    </div>
  );
}

/** Date and time on wheels that turn like a drum. The metal band swells with their speed. */
export function LiquidDateReel({ value, onChange, mode = 'date', years, minuteStep = 5, locale = 'en-GB', label, name, material, className = '', style }: LiquidDateReelProps) {
  useKitStyles();
  const bleed = 12, api = useRef<LiquidSurface | null>(null), p = useOnce(() => ({ s: new Spring(0, 170, 11) }));
  const m = /^(?:(\d{4})-(\d\d)-(\d\d))?T?(?:(\d\d):(\d\d))?/.exec(value);
  // The server's day may not be the browser's, so hydration starts from a fixed one and today follows at once.
  const now = useSyncExternalStore(never, () => new Date().setHours(0, 0, 0, 0), () => null);
  const today = now === null ? new Date(Number(m?.[1] ?? 2000), 0, 1) : new Date(now);
  const [y, mo, d, h, mi] = [Number(m?.[1] ?? today.getFullYear()), Number(m?.[2] ?? today.getMonth() + 1), Number(m?.[3] ?? today.getDate()), Number(m?.[4] ?? 9), Number(m?.[5] ?? 0)];
  const [first, last] = years ?? [today.getFullYear() - 60, today.getFullYear() + 20];
  const days = new Date(y, mo, 0).getDate();
  const emit = (Y: number, M: number, D: number, H: number, I: number) => {
    const date = `${Y}-${two(M)}-${two(Math.min(D, new Date(Y, M, 0).getDate()))}`, time = `${two(H)}:${two(I)}`;
    onChange(mode === 'date' ? date : mode === 'time' ? time : `${date}T${time}`);
  };
  const months = useOnce(() => ({ of: '', list: [] as string[] }));
  if (months.of !== locale) { months.of = locale; months.list = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2024, i, 1))); }
  const range = (a: number, b: number, f: (v: number) => string = String, by = 1) => Array.from({ length: Math.floor((b - a) / by) + 1 }, (_, i) => f(a + i * by));
  const spin = (v: number) => { p.s.target = Math.min(1, Math.abs(v) / 26); api.current?.wake(); };
  return (
    <div role="group" aria-label={label} className={`lm ${className}`} style={{ display: 'inline-flex', fontSize: 18, fontWeight: 550, ...style }}>
      <span style={{ position: 'absolute', left: 0, right: 0, top: 80, height: 40, borderRadius: 10 }}>
        <Metal api={api} material={material} bleed={bleed} still={stillRim(10)}
          step={(dt, s) => {
            const moving = p.s.step(dt, 0.004), v = p.s.value;
            rim(s, [{ x: s.width / 2, y: s.height / 2, w: s.width - 2 * bleed + 6 * v, h: 40 + 14 * v, radius: 10 + 8 * Math.max(0, v) }], 1.5 + 1.2 * Math.max(0, v), [1, 1, 1, 0.06]);
            return moving;
          }} />
      </span>
      {mode !== 'time' && <>
        <Reel label="Day" options={range(1, days)} index={Math.min(d, days) - 1} onPick={(i) => emit(y, mo, i + 1, h, mi)} spin={spin} />
        <Reel label="Month" options={months.list} index={mo - 1} onPick={(i) => emit(y, i + 1, d, h, mi)} spin={spin} />
        <Reel label="Year" options={range(first, last)} index={Math.max(0, Math.min(last - first, y - first))} onPick={(i) => emit(first + i, mo, d, h, mi)} spin={spin} />
      </>}
      {mode !== 'date' && <>
        <Reel label="Hour" options={range(0, 23, two)} index={h} onPick={(i) => emit(y, mo, d, i, mi)} spin={spin} />
        <Reel label="Minute" options={range(0, 59, two, minuteStep)} index={Math.min(Math.floor(59 / minuteStep), Math.round(mi / minuteStep))} onPick={(i) => emit(y, mo, d, h, i * minuteStep)} spin={spin} />
      </>}
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}
