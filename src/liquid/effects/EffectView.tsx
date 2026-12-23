import { useContext, useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { resolveMaterial } from '../materials';
import { LiquidTheme, useIsoLayoutEffect } from '../useLiquidSurface';
import { EffectSurface, effectsSupported, type EffectDef, type EffectFit } from './core';
import { paintSource, sourceKey, type EffectSource } from './mask';

export interface EffectBaseProps extends EffectSource, Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** 1 is the normal pace, 0 holds still, below 0 runs back. */
  speed?: number;
  /** Lets it come to rest, and picks it up again. */
  flowing?: boolean;
  fit?: EffectFit;
  /** Size of the shape within the box. */
  scale?: number;
  /** Degrees. */
  rotation?: number;
  /** Shares of the box, -1..1. */
  offsetX?: number;
  offsetY?: number;
  /** React to the pointer. Default true. */
  interactive?: boolean;
  /** Accessible name. Leave out when it is only decoration. */
  label?: string;
  /** Shown on top. */
  children?: ReactNode;
}
const ready = new Map<string, Promise<HTMLCanvasElement | ImageData | null>>();

function prepared<P extends object>(def: EffectDef<P>, source: EffectSource): Promise<HTMLCanvasElement | ImageData | null> {
  const make = () => paintSource(source).then((m) => m && def.prepare(m)), key = sourceKey(source);
  if (key === null) return make();
  const id = def.name + key;
  let known = ready.get(id);
  if (!known) {
    known = make();
    ready.set(id, known);
    known.catch(() => ready.delete(id));
    // Old ones go first; a page rarely shows more than a few.
    if (ready.size > 24) ready.delete(ready.keys().next().value as string);
  }
  return known;
}

/** A box filled by one effect. The named effects below give it their settings. */
export function EffectView<P extends object>({ def, params, still, image, path, viewBox, text, font, shape, speed = 1, flowing = true, fit = 'contain', scale = shape === 'none' && !image && !path && !text ? 1 : def.scale, rotation = 0,
  offsetX = 0, offsetY = 0, interactive = true, label, children, style, ...rest }: EffectBaseProps & { def: EffectDef<P>; params: P; still: string }) {
  const theme = resolveMaterial(useContext(LiquidTheme));
  const canvas = useRef<HTMLCanvasElement>(null), surface = useRef<EffectSurface<P> | null>(null);
  const [fallback, setFallback] = useState(false);
  const latest = useRef({ speed, flowing });
  latest.current = { speed, flowing };

  useIsoLayoutEffect(() => {
    const cv = canvas.current, host = cv?.parentElement;
    if (!cv || !host) return;
    if (!effectsSupported()) { setFallback(true); return; }
    const s = new EffectSurface(cv, def, theme);
    surface.current = s;
    const measure = () => s.resize(host.offsetWidth, host.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    return () => { ro.disconnect(); s.destroy(); surface.current = null; };
  }, [def]);
  useIsoLayoutEffect(() => {
    const s = surface.current;
    if (!s) return;
    Object.assign(s, { params, theme, speed, place: { fit, scale, rotation, offsetX, offsetY } });
    s.setFlowing(flowing);
  });

  const drawn = !image && !path && !text ? def.shapes[shape ?? 'diamond'] : undefined;
  const key = sourceKey({ image, path, viewBox, text, font, shape });
  // biome-ignore lint/correctness/useExhaustiveDependencies: `key` stands for the source
  useEffect(() => {
    const s = surface.current;
    if (!s) return;
    if (drawn !== undefined) { s.shape = drawn; s.wake(); return; }
    let current = true;
    prepared(def, { image, path, viewBox, text, font, shape: shape ?? 'diamond' }).then((m) => {
      if (current && m) { s.shape = -1; s.setMask(m); }
    }, (e) => console.warn(`[liquid] ${def.name}: could not read the image`, e));
    return () => { current = false; };
  }, [def, key, drawn, image]);

  const at = (e: { clientX: number; clientY: number; currentTarget: Element }) => {
    const s = surface.current, r = e.currentTarget.getBoundingClientRect();
    if (!s || !interactive) return null;
    s.reach.x.target = (e.clientX - r.left) / r.width - 0.5;
    s.reach.y.target = (e.clientY - r.top) / r.height - 0.5;
    s.reach.near.target = 1;
    s.wake();
    return s;
  };
  const leave = () => {
    const s = surface.current;
    if (s) { s.reach.near.target = 0; s.reach.press.target = 0; s.wake(); }
  };
  return (
    <div {...rest} role={label ? 'img' : rest.role} aria-label={label ?? rest['aria-label']}
      onPointerMove={(e) => { at(e); rest.onPointerMove?.(e); }}
      onPointerDown={(e) => { const s = at(e); if (s) s.reach.press.target = 1; rest.onPointerDown?.(e); }}
      onPointerUp={(e) => { const s = surface.current; if (s) { s.reach.press.target = 0; if (e.pointerType !== 'mouse') s.reach.near.target = 0; s.wake(); } rest.onPointerUp?.(e); }}
      onPointerLeave={(e) => { leave(); rest.onPointerLeave?.(e); }}
      onPointerCancel={(e) => { leave(); rest.onPointerCancel?.(e); }}
      style={{ position: 'relative', overflow: 'hidden', isolation: 'isolate', touchAction: 'pan-y', ...style }}>
      {fallback ? <span aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: -1, background: still }} />
        : <canvas ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }} />}
      {children}
    </div>
  );
}
