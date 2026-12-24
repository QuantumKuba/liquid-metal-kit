import {
  useContext, useEffect, useId, useRef, useState, useSyncExternalStore,
  type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactNode, type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { clamp01 } from './components';
import { LiquidButton, type LiquidButtonProps } from './controls';
import { ripplePage } from './page';
import { clipTo, cycleTab, Icon, ICONS, LiquidTravel, Metal, panelFill, rim, stepAll, stillPanel, useKitStyles, useMorph, useOnce } from './parts';
import { Spring } from './spring';
import { prefersReducedMotion, type LiquidBody, type LiquidSurface } from './surface';
import { LiquidTheme, useIsoLayoutEffect, type LiquidMaterialProp } from './useLiquidSurface';

const BLEED = 26;
/** How long a closing layer stays mounted while it shrinks, ms. */
const LEAVE = 320;

function usePresence(open: boolean): boolean {
  const [here, setHere] = useState(open);
  useEffect(() => {
    if (open) { setHere(true); return; }
    const t = setTimeout(() => setHere(false), LEAVE);
    return () => clearTimeout(t);
  }, [open]);
  return open || here;
}
/** True one frame after mounting, so CSS has a closed state to leave from. */
function useShown(open: boolean): boolean {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!open) { setShown(false); return; }
    const t = setTimeout(() => setShown(true), 16);
    return () => clearTimeout(t);
  }, [open]);
  return open && shown;
}

/** React 18 does not know the `inert` attribute, so it is set on the element. */
const inert = (on: boolean) => (el: HTMLElement | null) => { if (el) el.inert = on; };

// ─── Layer: a panel that wells out of its control ────────────────────────

export type LiquidSide = 'bottom' | 'top' | 'right';
export interface LiquidLayerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  open: boolean;
  onClose: () => void;
  /** The control it grows out of. */
  anchor: RefObject<HTMLElement | null>;
  side?: LiquidSide;
  align?: 'start' | 'center' | 'end';
  gap?: number;
  radius?: number;
  /** At least as wide as the control. */
  matchWidth?: boolean;
  /** Takes focus on opening and gives it back on closing. */
  takeFocus?: boolean;
  material?: LiquidMaterialProp;
  layerRef?: RefObject<HTMLDivElement | null>;
  children?: ReactNode;
}

/** A floating panel: a drop leaves the control, swells into the panel, and the neck between them snaps. */
export function LiquidLayer(props: LiquidLayerProps) {
  const here = usePresence(props.open);
  if (!here || typeof document === 'undefined') return null;
  return createPortal(<Layer {...props} />, props.anchor.current?.closest('dialog') ?? document.body);
}

function Layer({ open, onClose, anchor, side = 'bottom', align = 'start', gap = 10, radius = 14, matchWidth, takeFocus = true, material, layerRef, children, style, className = '', onKeyDown, ...rest }: LiquidLayerProps) {
  useKitStyles();
  const own = useRef<HTMLDivElement>(null), box = layerRef ?? own, inside = useRef(false);
  const seed = useRef({ x: 40, y: -5 }).current;
  const shown = useShown(open), step = useMorph(open, seed, radius, BLEED);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => { if (box.current) box.current.inert = !open; }, [open, box]);

  useIsoLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const el = box.current, a = anchor.current?.getBoundingClientRect();
      if (!el || !a) return;
      if (matchWidth) el.style.minWidth = `${a.width}px`;
      const w = el.offsetWidth, h = el.offsetHeight, m = 8, W = document.documentElement.clientWidth, H = innerHeight;
      let x: number, y: number, s = side;
      if (s === 'right') {
        x = a.right + gap; y = a.top - 6;
        const flip = x + w > W - m && a.left - gap - w > m;
        if (flip) x = a.left - gap - w;
        else if (x + w > W - m) { x = Math.max(m, W - m - w); y = a.bottom + gap; s = 'bottom'; }
        y = Math.max(m, Math.min(H - m - h, y));
        seed.x = s === 'bottom' ? a.left + 24 - x : flip ? w + gap / 2 : -gap / 2;
        seed.y = s === 'bottom' ? -gap / 2 : a.top + a.height / 2 - y;
      } else {
        if (s === 'bottom' && a.bottom + gap + h > H - m && a.top - gap - h > m) s = 'top';
        else if (s === 'top' && a.top - gap - h < m && a.bottom + gap + h < H - m) s = 'bottom';
        x = align === 'start' ? a.left : align === 'end' ? a.right - w : a.left + a.width / 2 - w / 2;
        x = Math.max(m, Math.min(W - m - w, x));
        y = s === 'bottom' ? a.bottom + gap : a.top - gap - h;
        y = Math.max(m, Math.min(H - m - h, y));
        seed.x = Math.max(28, Math.min(w - 28, a.left + a.width / 2 - x));
        seed.y = s === 'bottom' ? -gap / 2 : h + gap / 2;
      }
      el.style.left = `${x}px`; el.style.top = `${y}px`;
    };
    place();
    const ro = new ResizeObserver(place);
    if (box.current) ro.observe(box.current);
    addEventListener('scroll', place, { capture: true, passive: true });
    addEventListener('resize', place);
    return () => { ro.disconnect(); removeEventListener('scroll', place, { capture: true }); removeEventListener('resize', place); };
  }, [open, side, align, gap, matchWidth]);

  useEffect(() => {
    if (!open) return;
    const down = (e: globalThis.PointerEvent) => {
      if (!inside.current && !anchor.current?.contains(e.target as Node)) close.current();
      inside.current = false;
    };
    document.addEventListener('pointerdown', down);
    return () => document.removeEventListener('pointerdown', down);
  }, [open, anchor]);

  useEffect(() => {
    if (!open || !takeFocus) return;
    const el = box.current, back = anchor.current;
    if (el && !el.contains(document.activeElement)) (el.querySelector<HTMLElement>('[data-autofocus]') ?? el).focus({ preventScroll: true });
    return () => { if (el?.contains(document.activeElement) || document.activeElement === document.body) back?.focus({ preventScroll: true }); };
  }, [open, takeFocus]);

  return (
    <div {...rest} ref={box as RefObject<HTMLDivElement>} tabIndex={-1} data-open={shown ? '' : undefined} className={`lm lm-layer ${className}`} style={{ left: 0, top: 0, maxWidth: 'calc(100vw - 16px)', ...style }}
      // React events cross portals, so a press in a submenu counts as inside its parent too.
      onPointerDownCapture={() => { inside.current = true; }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose(); }
      }}>
      <Metal material={material} bleed={BLEED} step={step} still={stillPanel(radius)} />
      <div className="lm-body">{children}</div>
    </div>
  );
}

// ─── Popover ─────────────────────────────────────────────────────────────

export interface LiquidPopoverProps {
  /** Label of the button that opens it. */
  trigger: ReactNode;
  /** Accessible name of the panel. */
  label: string;
  /** Contents, or a function given `close`. */
  children: ReactNode | ((close: () => void) => ReactNode);
  side?: 'bottom' | 'top';
  align?: 'start' | 'center' | 'end';
  button?: Omit<LiquidButtonProps, 'children' | 'onClick'>;
  material?: LiquidMaterialProp;
  style?: CSSProperties;
}

/** A small surface that wells out of its button. */
export function LiquidPopover({ trigger, label, children, side = 'bottom', align = 'center', button, material, style }: LiquidPopoverProps) {
  const [open, setOpen] = useState(false), anchor = useRef<HTMLSpanElement>(null), layer = useRef<HTMLDivElement>(null), id = useId();
  const close = () => setOpen(false);
  const control = useControl(anchor);
  return (
    <>
      <span ref={anchor} style={{ display: 'inline-flex' }}>
        <LiquidButton variant="outline" material={material} {...button} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>{trigger}</LiquidButton>
      </span>
      <LiquidLayer id={id} role="dialog" aria-label={label} open={open} onClose={close} anchor={control} side={side} align={align} material={material} layerRef={layer}
        onKeyDown={(e) => cycleTab(e, layer.current)} style={{ width: 300 }}>
        <div style={{ padding: 20, ...style }}>{typeof children === 'function' ? children(close) : children}</div>
      </LiquidLayer>
    </>
  );
}
/** The button inside a wrapper, as a ref, so focus goes back to it and not to the wrapper. */
function useControl(wrap: RefObject<HTMLElement | null>): RefObject<HTMLElement | null> {
  return useOnce(() => ({ get current() { return wrap.current?.querySelector<HTMLElement>('button,a') ?? null; } }));
}

// ─── Menu ────────────────────────────────────────────────────────────────

export type LiquidMenuEntry =
  | 'separator'
  | { heading: string }
  | {
    label: string;
    icon?: ReactNode;
    /** Shown at the end of the row, such as `⌘K`. */
    hint?: string;
    onSelect?: () => void;
    /** `true` or `false` makes it a checkbox item, which leaves the menu open. */
    checked?: boolean;
    /** With `checked`: one of a group. Choosing it closes the menu. */
    radio?: boolean;
    items?: LiquidMenuEntry[];
    disabled?: boolean;
    danger?: boolean;
  };
type Row = Extract<LiquidMenuEntry, { label: string }>;

export interface LiquidMenuProps {
  /** Label of the button that opens it. */
  trigger?: ReactNode;
  items: LiquidMenuEntry[];
  /** Accessible name of the menu. */
  label: string;
  side?: 'bottom' | 'top';
  align?: 'start' | 'center' | 'end';
  button?: Omit<LiquidButtonProps, 'children' | 'onClick'>;
  material?: LiquidMaterialProp;
}

/** Actions, checkboxes, choices and submenus. Metal follows the highlighted row. */
export function LiquidMenu({ trigger, items, label, side = 'bottom', align = 'start', button, material }: LiquidMenuProps) {
  const [open, setOpen] = useState(false), anchor = useRef<HTMLSpanElement>(null), id = useId(), control = useControl(anchor);
  return (
    <>
      <span ref={anchor} style={{ display: 'inline-flex' }}>
        <LiquidButton variant="outline" material={material} icon={<Icon d={ICONS.down} />} {...button} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}
          onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); } }}>{trigger}</LiquidButton>
      </span>
      <MenuLayer id={id} items={items} label={label} open={open} onClose={() => setOpen(false)} closeAll={() => setOpen(false)} anchor={control} side={side} align={align} material={material} />
    </>
  );
}

function MenuLayer({ items, label, open, closeAll, onClose, anchor, side, align, material, id }: {
  items: LiquidMenuEntry[]; label: string; open: boolean; closeAll: () => void; onClose: () => void; anchor: RefObject<HTMLElement | null>; side: LiquidSide; align?: 'start' | 'center' | 'end'; material?: LiquidMaterialProp; id?: string;
}) {
  const layer = useRef<HTMLDivElement>(null), typed = useRef({ text: '', at: 0 }), hover = useRef(0);
  const [at, setAt] = useState<HTMLElement | null>(null), [sub, setSub] = useState<number | null>(null);
  const subAnchor = useRef<HTMLElement | null>(null);
  useEffect(() => { if (!open) { setAt(null); setSub(null); } return () => clearTimeout(hover.current); }, [open]);
  const rows = () => [...(layer.current?.querySelectorAll<HTMLElement>('.lm-row:not([aria-disabled=true])') ?? [])];
  const focus = (el: HTMLElement | undefined) => { el?.focus({ preventScroll: false }); };
  const openSub = (i: number, el: HTMLElement) => { subAnchor.current = el; setSub(i); };
  const pick = (row: Row, i: number, el: HTMLElement) => {
    if (row.disabled) return;
    if (row.items) { openSub(i, el); return; }
    row.onSelect?.();
    if (row.checked === undefined || row.radio) closeAll();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    // Keys pressed in a submenu bubble here through React; they are its own business.
    if (!layer.current?.contains(e.target as Node)) return;
    const all = rows(), now = all.indexOf(document.activeElement as HTMLElement), n = all.length;
    if (e.key === 'ArrowDown') focus(all[(now + 1) % n]);
    else if (e.key === 'ArrowUp') focus(all[(now - 1 + n) % n]);
    else if (e.key === 'Home') focus(all[0]);
    else if (e.key === 'End') focus(all[n - 1]);
    else if (e.key === 'Tab') { closeAll(); return; }
    else if (e.key === 'ArrowRight' && all[now]?.getAttribute('aria-haspopup')) { all[now].click(); }
    else if (e.key === 'ArrowLeft' && side === 'right') { onClose(); }
    else if (e.key === 'Enter' || e.key === ' ') all[now]?.click();
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      const t = typed.current, time = performance.now();
      t.text = (time - t.at > 600 ? '' : t.text) + e.key.toLowerCase(); t.at = time;
      focus(all.find((r) => r.dataset.name?.startsWith(t.text)));
    } else return;
    e.preventDefault();
    e.stopPropagation();
  };
  return (
    <LiquidLayer id={id} role="menu" aria-label={label} open={open} onClose={onClose} anchor={anchor} side={side} align={align} material={material} layerRef={layer} onKeyDown={onKeyDown} style={{ minWidth: 200 }}>
      <div className="lm-list" style={{ maxHeight: 'min(420px, calc(100dvh - 24px))' }} onPointerLeave={() => { if (sub === null) { layer.current?.focus({ preventScroll: true }); setAt(null); } }}>
        <LiquidTravel at={at} material={material} radius={9} />
        {items.map((it, i) => {
          if (it === 'separator') return <div key={i} role="separator" className="lm-sep" />;
          if ('heading' in it) return <div key={i} className="lm-head">{it.heading}</div>;
          const marked = it.checked !== undefined;
          return (
            <div key={i}>
              <div className="lm-row" role={marked ? (it.radio ? 'menuitemradio' : 'menuitemcheckbox') : 'menuitem'} aria-checked={it.checked} aria-disabled={it.disabled || undefined} tabIndex={-1}
                aria-haspopup={it.items ? 'menu' : undefined} aria-expanded={it.items ? sub === i : undefined} data-danger={it.danger ? '' : undefined} data-name={it.label.toLowerCase()}
                data-autofocus={i === items.findIndex((r) => r !== 'separator' && 'label' in r && !r.disabled) ? '' : undefined}
                onFocus={(e) => setAt(e.currentTarget)} onClick={(e) => pick(it, i, e.currentTarget)}
                onPointerMove={(e) => {
                  const el = e.currentTarget;
                  if (e.pointerType === 'touch' || it.disabled || document.activeElement === el) return;
                  el.focus({ preventScroll: true });
                  clearTimeout(hover.current);
                  // A pause, so crossing other rows on the way into a submenu does not close it.
                  hover.current = window.setTimeout(() => (it.items ? openSub(i, el) : setSub(null)), 140);
                }}>
                {marked && <span className="lm-mark">{it.checked && <Icon d={it.radio ? ICONS.dot : ICONS.check} />}</span>}
                {it.icon}<span className="lm-grow">{it.label}</span>
                {it.hint && <span className="lm-hint">{it.hint}</span>}{it.items && <Icon d={ICONS.right} />}
              </div>
              {it.items && <MenuLayer items={it.items} label={it.label} open={open && sub === i} onClose={() => setSub(null)} closeAll={closeAll} anchor={subAnchor} side="right" material={material} />}
            </div>
          );
        })}
      </div>
    </LiquidLayer>
  );
}

// ─── Select ──────────────────────────────────────────────────────────────

export interface LiquidSelectProps<T extends string> {
  options: ReadonlyArray<{ value: T; label: string; disabled?: boolean }>;
  value: T | null;
  onChange: (value: T) => void;
  label: string;
  hideLabel?: boolean;
  placeholder?: string;
  /** Placeholder of a filter field over the options, for long lists. */
  search?: string;
  empty?: string;
  name?: string;
  disabled?: boolean;
  material?: LiquidMaterialProp;
  className?: string;
  style?: CSSProperties;
}

/** Choose one from a list that wells out of its field. */
export function LiquidSelect<T extends string>({ options, value, onChange, label, hideLabel, placeholder = 'Choose', search, empty = 'No results', name, disabled, material, className = '', style }: LiquidSelectProps<T>) {
  useKitStyles();
  const id = useId(), anchor = useRef<HTMLButtonElement>(null), list = useRef<HTMLDivElement>(null), typed = useRef({ text: '', at: 0 });
  const [open, setOpen] = useState(false), [query, setQuery] = useState(''), [on, setOn] = useState(0), [at, setAt] = useState<HTMLElement | null>(null);
  const shown = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const now = options.find((o) => o.value === value);
  const show = () => { setQuery(''); setOn(Math.max(0, options.findIndex((o) => o.value === value))); setOpen(true); };
  const pick = (i: number) => { const o = shown[i]; if (o && !o.disabled) { onChange(o.value); setOpen(false); } };
  // Runs after each render: the row at `on` changes as the filter does.
  useEffect(() => {
    const el = open ? (list.current?.querySelector<HTMLElement>(`[data-i="${on}"]`) ?? null) : null;
    if (el !== at) { setAt(el); el?.scrollIntoView({ block: 'nearest' }); }
  });
  const move = (from: number, d: number) => { for (let i = from + d; i >= 0 && i < shown.length; i += d) if (!shown[i].disabled) { setOn(i); return; } };
  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    if (e.key === 'ArrowDown') move(on, 1);
    else if (e.key === 'ArrowUp') move(on, -1);
    else if (e.key === 'Home' && !search) move(-1, 1);
    else if (e.key === 'End' && !search) move(shown.length, -1);
    else if (e.key === 'Enter' || (e.key === ' ' && !search)) pick(on);
    else if (e.key === 'Tab') { setOpen(false); return; }
    else if (!search && e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      const t = typed.current, time = performance.now();
      t.text = (time - t.at > 600 ? '' : t.text) + e.key.toLowerCase(); t.at = time;
      const i = shown.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(t.text));
      if (i >= 0) setOn(i);
    } else return;
    e.preventDefault();
  };
  const active = open && shown[on] ? `${id}-${on}` : undefined;
  return (
    <div className={`lm ${className}`} style={style}>
      <span id={`${id}-l`} className={hideLabel ? 'lm-sr' : undefined} style={hideLabel ? undefined : { display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 550 }}>{label}</span>
      <button ref={anchor} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-list` : undefined} aria-labelledby={`${id}-l ${id}-v`} aria-activedescendant={search ? undefined : active} disabled={disabled}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}
        style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, width: '100%', height: 48, padding: '0 14px', textAlign: 'left', ['--lm-r' as string]: '10px' }}>
        <Metal material={material} bleed={6} flowing={open} still={stillPanel(10)}
          step={(_, s) => { rim(s, [{ x: s.width / 2, y: s.height / 2, w: s.width - 12, h: s.height - 12, radius: 10 }], open ? 2 : 1.25, panelFill(s.canvas.parentElement)); return false; }} />
        <span id={`${id}-v`} className="lm-label" style={now ? undefined : { color: 'var(--liquid-soft)' }}>{now?.label ?? placeholder}</span>
        <Icon d={ICONS.down} />
      </button>
      {name && <input type="hidden" name={name} value={value ?? ''} />}
      <LiquidLayer open={open} onClose={() => setOpen(false)} anchor={anchor} matchWidth takeFocus={search !== undefined} material={material}>
        {search !== undefined && (
          <div className="lm-field" style={{ height: 48, padding: '0 18px', borderBottom: '1px solid var(--liquid-line)' }}>
            <input data-autofocus="" role="combobox" aria-expanded="true" aria-controls={`${id}-list`} aria-activedescendant={active} aria-label={search} placeholder={search} value={query} onChange={(e) => { setQuery(e.target.value); setOn(0); }} onKeyDown={onKeyDown} />
          </div>
        )}
        <div ref={list} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-l`} className="lm-list" style={{ maxHeight: 'min(300px, 50dvh)' }}>
          <LiquidTravel at={at} material={material} radius={9} />
          {shown.map((o, i) => (
            <div key={o.value} id={`${id}-${i}`} data-i={i} role="option" aria-selected={o.value === value} aria-disabled={o.disabled || undefined} className="lm-row"
              onPointerMove={() => { if (i !== on && !o.disabled) setOn(i); }} onClick={() => pick(i)}>
              <span className="lm-grow">{o.label}</span><span className="lm-mark">{o.value === value && <Icon d={ICONS.check} />}</span>
            </div>
          ))}
          {shown.length === 0 && <div className="lm-row" aria-live="polite" style={{ color: 'var(--liquid-soft)', cursor: 'default' }}>{empty}</div>}
        </div>
      </LiquidLayer>
    </div>
  );
}

// ─── Dialog ──────────────────────────────────────────────────────────────

export interface LiquidDialogProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
  /** Must be answered: pressing outside does nothing, and it is announced as an alert. */
  alert?: boolean;
  /** How dark the page behind goes, 0..1. */
  dim?: number;
  width?: number;
  radius?: number;
  material?: LiquidMaterialProp;
}

/** A pane that wells up from what was pressed, over a dimmed page. */
export function LiquidDialog(props: LiquidDialogProps) {
  const here = usePresence(props.open);
  return here ? <Dialog {...props} /> : null;
}
function Dialog({ open, onClose, title, children, alert, dim = 0.6, width = 440, radius = 18, material }: LiquidDialogProps) {
  useKitStyles();
  const box = useRef<HTMLDialogElement>(null), id = useId(), seed = useRef({ x: width / 2, y: 0 }).current;
  const shown = useShown(open), step = useMorph(open, seed, radius, BLEED);
  useIsoLayoutEffect(() => {
    const el = box.current, from = document.activeElement;
    if (!el || el.open) return;
    const a = from && from !== document.body ? from.getBoundingClientRect() : null;
    el.showModal();
    const r = el.getBoundingClientRect();
    // Grow from the edge nearest to what was pressed.
    seed.x = Math.max(40, Math.min(r.width - 40, a ? a.left + a.width / 2 - r.left : r.width / 2));
    seed.y = a && a.top < r.top + r.height / 2 ? 4 : r.height - 4;
    return () => { el.close(); if (from instanceof HTMLElement) from.focus({ preventScroll: true }); };
  }, []);
  return (
    <dialog ref={box} role={alert ? 'alertdialog' : undefined} aria-labelledby={id} data-open={shown ? '' : undefined} className="lm lm-dialog" style={{ width, ['--lm-dim' as string]: dim }}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onPointerDown={(e) => {
        if (alert || e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
      }}>
      <Metal material={material} bleed={BLEED} step={step} still={stillPanel(radius)} />
      <div className="lm-body">
        <h2 id={id} style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 600, letterSpacing: '-.01em' }}>{title}</h2>
        {typeof children === 'function' ? children(onClose) : children}
      </div>
    </dialog>
  );
}

// ─── Accordion ───────────────────────────────────────────────────────────

export interface LiquidAccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Up to 12 items share one body of metal. */
  items: ReadonlyArray<{ title: ReactNode; content: ReactNode; disabled?: boolean }>;
  /** Several may be open at once. */
  multiple?: boolean;
  /** Rows that start open, counted from 0. */
  defaultOpen?: readonly number[];
  radius?: number;
  material?: LiquidMaterialProp;
}

/** Rows in one body of metal. The one you open pulls away from its neighbours, and sticky necks let go. */
export function LiquidAccordion({ items, multiple = false, defaultOpen = [], radius = 14, material, className = '', ...rest }: LiquidAccordionProps) {
  useKitStyles();
  const [open, setOpen] = useState<readonly number[]>(defaultOpen), root = useRef<HTMLDivElement>(null), until = useRef(0), id = useId(), bleed = 10;
  const toggle = (i: number) => { until.current = performance.now() + 700; setOpen(open.includes(i) ? open.filter((k) => k !== i) : multiple ? [...open, i] : [i]); };
  return (
    <div {...rest} ref={root} className={`lm lm-acc ${className}`}>
      <Metal material={material} bleed={bleed} still={stillPanel(radius)}
        step={(_, s) => {
          const bodies: LiquidBody[] = [], W = s.width - 2 * bleed, x = s.width / 2;
          let end: number | null = null;
          for (const el of root.current?.querySelectorAll<HTMLElement>(':scope > .lm-acc-item') ?? []) {
            const top = bleed + el.offsetTop, h = el.offsetHeight;
            const above = bodies[bodies.length - 1];
            // Rows that touch are one body.
            if (above && end !== null && top - end < 0.5) { above.h += h; above.y += h / 2; end = top + h; continue; }
            const hold = end === null ? 0 : clamp01(1 - (top - end) / 13);
            // Rows about to touch are bridged by a neck that thins out as they part.
            if (end !== null && hold > 0.02) bodies.push({ x, y: (top + end) / 2, w: (W - 6) * (0.5 + 0.5 * hold), h: (2 * radius + 2) * hold, radius: 2 + 6 * (1 - hold) });
            bodies.push({ x, y: top + h / 2, w: W, h, radius });
            end = top + h;
          }
          rim(s, bodies, 1.5, panelFill(root.current), 8);
          return !prefersReducedMotion() && performance.now() < until.current;
        }} />
      {items.map((it, i) => {
        const on = open.includes(i);
        return (
          <div key={i} className="lm-acc-item" data-open={on ? '' : undefined}>
            <h3><button type="button" id={`${id}-h${i}`} className="lm-acc-head" aria-expanded={on} aria-controls={`${id}-p${i}`} disabled={it.disabled} onClick={() => toggle(i)} style={{ ['--lm-r' as string]: `${radius}px` }}>{it.title}<Icon d={ICONS.down} /></button></h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-h${i}`} className="lm-acc-panel" ref={inert(!on)}><div><div>{it.content}</div></div></div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Toasts ──────────────────────────────────────────────────────────────

export interface LiquidToastOptions {
  description?: ReactNode;
  icon?: ReactNode;
  action?: { label: string; onClick: () => void };
  /** ms before it leaves by itself. 0 keeps it. Default 5000. */
  duration?: number;
  /** Interrupts a screen reader. */
  urgent?: boolean;
}
interface Toast extends LiquidToastOptions { id: number; title: ReactNode; gone: boolean }
export interface LiquidToastApi {
  /** Shows a toast and returns its id. */
  (title: ReactNode, options?: LiquidToastOptions): number;
  /** Dismisses one, or all. */
  dismiss: (id?: number) => void;
  /** @internal */ store: { get: () => readonly Toast[]; on: (f: () => void) => () => void };
}

/** A queue of its own, for a second toaster. */
export function createLiquidToast(): LiquidToastApi {
  let list: readonly Toast[] = [], next = 1;
  const subs = new Set<() => void>();
  const set = (l: readonly Toast[]) => { list = l; for (const f of subs) f(); };
  const show = (title: ReactNode, options: LiquidToastOptions = {}) => { const id = next++; set([{ ...options, id, title, gone: false }, ...list]); return id; };
  const dismiss = (id?: number) => {
    set(list.map((t) => (id === undefined || t.id === id ? { ...t, gone: true } : t)));
    setTimeout(() => set(list.filter((t) => !t.gone || (id !== undefined && t.id !== id))), 420);
  };
  return Object.assign(show, { dismiss, store: { get: () => list, on: (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; } } });
}
export const liquidToast = createLiquidToast();
const NONE: readonly Toast[] = [];

export interface LiquidToasterProps {
  toast?: LiquidToastApi;
  side?: 'top' | 'bottom';
  align?: 'start' | 'center' | 'end';
  offset?: number;
  /** The page leans in as a toast arrives, then metal ripples out across it, bending and blurring everything. */
  ripple?: boolean;
  /** Accessible name of the list. */
  label?: string;
  labels?: { less?: string; clear?: string; close?: string };
  material?: LiquidMaterialProp;
}

/** Place once. Toasts drip in from the edge and pile up; press the pile to spread it, swipe one away. */
export function LiquidToaster({ toast = liquidToast, side = 'top', align = 'end', offset = 16, ripple = true, label = 'Notifications', labels, material }: LiquidToasterProps) {
  useKitStyles();
  const themed = useContext(LiquidTheme), metal = material ?? themed;
  const list = useSyncExternalStore(toast.store.on, toast.store.get, () => NONE);
  const [mounted, setMounted] = useState(false), [spread, setSpread] = useState(false), [held, setHeld] = useState(false);
  const root = useRef<HTMLOListElement>(null), heights = useRef(new Map<number, number>()), [, redraw] = useState(0), seen = useRef(0);
  useEffect(() => setMounted(true), []);
  const live = list.filter((t) => !t.gone), newest = live[0]?.id ?? 0;
  useEffect(() => { if (live.length < 2) setSpread(false); }, [live.length]);
  useEffect(() => {
    if (newest <= seen.current) return;
    seen.current = newest;
    const r = root.current?.getBoundingClientRect();
    if (ripple && r) ripplePage({ x: r.left + r.width / 2, y: side === 'top' ? r.top + 32 : r.bottom - 32 }, { material: metal, skip: (el) => el === root.current });
  }, [newest, ripple, side, metal]);
  if (!mounted) return null;
  const dir = side === 'top' ? 1 : -1, open = spread && live.length > 1;
  const h = (t: Toast) => heights.current.get(t.id) ?? 64;
  let y = open ? 44 : 0;
  const place = new Map(live.map((t, i) => {
    const at = open ? y : i * 11;
    y += h(t) + 10;
    return [t.id, { y: at * dir, scale: open ? 1 : 1 - i * 0.05, hidden: !open && i > 2 }] as const;
  }));
  return createPortal(
    <ol ref={root} data-liquid-toasts="" className="lm lm-toasts" aria-label={label} tabIndex={live.length > 0 ? -1 : undefined}
      onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
      onKeyDown={(e) => { if (e.key === 'Escape') setSpread(false); }}
      style={{ position: 'fixed', [side]: offset, height: Math.max(64, live[0] ? h(live[0]) : 0), ...(align === 'end' ? { right: offset } : align === 'start' ? { left: offset } : { left: '50%', transform: 'translateX(-50%)' }) }}>
      {open && (
        <li style={{ position: 'absolute', [side]: 0, right: 0, display: 'flex', gap: 8, pointerEvents: 'auto', zIndex: 99 }}>
          <LiquidButton size="sm" variant="outline" material={metal} style={{ background: 'var(--liquid-panel)', borderRadius: 10 }} onClick={() => setSpread(false)}>{labels?.less ?? 'Show less'}</LiquidButton>
          <LiquidButton size="sm" variant="outline" material={metal} style={{ background: 'var(--liquid-panel)', borderRadius: 10 }} onClick={() => toast.dismiss()}>{labels?.clear ?? 'Clear all'}</LiquidButton>
        </li>
      )}
      {list.map((t, i) => (
        <ToastItem key={t.id} t={t} z={list.length - i} at={place.get(t.id)} side={side} paused={held || open} covered={!open && !t.gone && t.id !== newest} material={metal} closeLabel={labels?.close ?? 'Close'}
          onHeight={(v) => { if (heights.current.get(t.id) !== v) { heights.current.set(t.id, v); redraw((n) => n + 1); } }}
          onClose={() => { heights.current.delete(t.id); toast.dismiss(t.id); }} onPress={live.length > 1 && !open ? () => setSpread(true) : undefined} />
      ))}
    </ol>, document.body);
}

function ToastItem({ t, z, at, side, paused, covered, material, closeLabel, onHeight, onClose, onPress }: {
  t: Toast; z: number; at?: { y: number; scale: number; hidden: boolean }; side: 'top' | 'bottom'; paused: boolean; covered: boolean; material: LiquidMaterialProp; closeLabel: string;
  onHeight: (h: number) => void; onClose: () => void; onPress?: () => void;
}) {
  const el = useRef<HTMLLIElement>(null), left = useRef(t.duration ?? 5000), last = useRef(at), drag = useRef<{ x: number; y: number } | null>(null), api = useRef<LiquidSurface | null>(null);
  const [off, setOff] = useState(0), [ready, setReady] = useState(false), shut = useRef(onClose);
  shut.current = onClose;
  if (at) last.current = at;
  const p = useOnce(() => ({ g: new Spring(0, 190, 15), n: new Spring(1, 110, 16) }));
  // The page leans in first; the toast drips out of the edge as it lets go.
  useEffect(() => { const a = setTimeout(() => { setReady(true); api.current?.wake(); }, prefersReducedMotion() ? 0 : 230); return () => clearTimeout(a); }, []);
  useIsoLayoutEffect(() => { if (el.current) onHeight(el.current.offsetHeight); });
  useEffect(() => {
    if (paused || t.gone || left.current <= 0) return;
    const began = performance.now(), id = setTimeout(() => shut.current(), left.current);
    return () => { clearTimeout(id); left.current = Math.max(400, left.current - (performance.now() - began)); };
  }, [paused, t.gone]);
  const pos = last.current ?? { y: 0, scale: 1, hidden: false }, gone = t.gone, up = side === 'top', bleed = 26;
  const fly = gone && off !== 0 ? Math.sign(off) * 460 : off;
  return (
    <li ref={el} className="lm-toast" data-gone={gone ? '' : undefined} role={t.urgent ? 'alert' : 'status'} aria-atomic="true"
      style={{ [side]: 0, zIndex: z, transformOrigin: up ? 'bottom' : 'top', transform: `translate(${fly}px,${pos.y}px) scale(${pos.scale})`, opacity: (gone && off !== 0) || pos.hidden ? 0 : 1 - Math.min(0.6, Math.abs(off) / 400), transition: drag.current ? 'none' : undefined, cursor: onPress ? 'pointer' : undefined }}
      onPointerDown={(e) => { if (!(e.target as Element).closest('button')) { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); } }}
      onPointerMove={(e) => { if (drag.current) setOff(e.clientX - drag.current.x); }}
      onPointerUp={() => {
        if (!drag.current) return;
        drag.current = null;
        if (Math.abs(off) > 90) onClose(); else { setOff(0); if (Math.abs(off) < 4) onPress?.(); }
      }}
      onPointerCancel={() => { drag.current = null; setOff(0); }}>
      <Metal api={api} material={material} bleed={bleed} flowing={!covered} still={stillPanel(16)}
        step={(dt, s) => {
          const show = ready && !gone;
          p.g.target = show || (gone && off !== 0) ? 1 : 0; p.n.target = show && p.g.value > 0.8 ? 0 : 1;
          const moving = stepAll(dt, [p.g, p.n], 0.002), W = s.width - 2 * bleed, H = s.height - 2 * bleed, g = Math.max(0, p.g.value), c = Math.min(1, g), n = Math.max(0, p.n.value);
          const edge = up ? bleed - 16 : bleed + H + 16, cy = s.height / 2;
          const w = 26 + (W - 26) * Math.min(1.02, g ** 1.5), hh = 12 + (H - 12) * g;
          const bodies: LiquidBody[] = g < 0.015 ? [] : [{ x: s.width / 2, y: edge + (cy - edge) * c, w, h: hh, radius: 16 * c + (1 - c) * 7 }];
          if (n > 0.04 && g > 0.015) bodies.push({ x: s.width / 2, y: edge, w: 90 * n, h: 16 * n, radius: 8 * n });
          clipTo(s.canvas.nextElementSibling, bodies[0] ?? null, s, bleed);
          rim(s, bodies, 1.5, panelFill(s.canvas.parentElement), 26 * n);
          return moving;
        }} />
      <div className="lm-body" style={{ opacity: ready && !gone && !covered ? 1 : 0 }} ref={inert(covered || gone)}>
        {t.icon}
        <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontWeight: 600 }}>{t.title}</div>{t.description && <div style={{ color: 'var(--liquid-soft)', fontSize: 14 }}>{t.description}</div>}</div>
        {t.action && <LiquidButton size="sm" radius={8} material={material} onClick={() => { t.action?.onClick(); onClose(); }}>{t.action.label}</LiquidButton>}
        <button type="button" aria-label={closeLabel} onClick={onClose} style={{ width: 32, height: 32, marginRight: -8, display: 'grid', placeItems: 'center', color: 'var(--liquid-soft)' }}><Icon d={ICONS.cross} size={14} /></button>
      </div>
      {onPress && z > 0 && !covered && <button type="button" className="lm-sr" onClick={onPress}>Show all notifications</button>}
    </li>
  );
}
