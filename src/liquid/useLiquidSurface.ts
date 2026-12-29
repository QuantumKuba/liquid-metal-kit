import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { resolveMaterial, type LiquidMaterial, type LiquidMaterialName } from './materials';
import { isLiquidSupported, LiquidSurface, type LiquidStep } from './surface';

export type LiquidMaterialProp = LiquidMaterialName | LiquidMaterial;

/** The metal every liquid component below uses unless it is given its own `material`. */
export const LiquidTheme = createContext<LiquidMaterialProp>('silver');

export const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Drive one liquid surface on a canvas that fills `host` plus `bleed` px each
 * side. `step` runs every frame while the surface is awake; it always sees the
 * latest render's values. Returns the surface (null until mounted) and whether
 * the CSS fallback should show.
 */
export function useLiquidSurface(
  host: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
  opts: { step: LiquidStep; material?: LiquidMaterialProp; flowing?: boolean; bleed?: number; onResize?: (surface: LiquidSurface) => void }
): { surface: RefObject<LiquidSurface | null>; fallback: boolean } {
  const themed = useContext(LiquidTheme);
  const { material = themed, flowing = true, bleed = 0 } = opts;
  const surface = useRef<LiquidSurface | null>(null);
  const latest = useRef(opts);
  latest.current = opts;
  const [fallback, setFallback] = useState(false);

  useIsoLayoutEffect(() => {
    const el = host.current, cv = canvas.current;
    if (!el || !cv) return;
    const metal = resolveMaterial(latest.current.material ?? themed);
    if (!isLiquidSupported(metal)) { setFallback(true); return; }
    const s = new LiquidSurface(cv, (dt, self) => latest.current.step(dt, self), latest.current.flowing ?? true);
    s.material = metal;
    surface.current = s;
    // offsetWidth, not getBoundingClientRect: a parent's transform must not change the size.
    const measure = () => {
      s.resize(el.offsetWidth + 2 * bleed, el.offsetHeight + 2 * bleed);
      latest.current.onResize?.(s);
    };
    measure();
    const ro = new ResizeObserver(() => {
      if (s.width === el.offsetWidth + 2 * bleed && s.height === el.offsetHeight + 2 * bleed) return;
      measure();
      // Drawn at once: until the next frame the page would show the old picture stretched to the new size.
      s.advance(0, false);
      s.wake();
    });
    ro.observe(el);
    return () => { ro.disconnect(); s.destroy(); surface.current = null; };
  }, [host, canvas, bleed]);

  useEffect(() => { surface.current?.setFlowing(flowing); }, [flowing]);
  useEffect(() => {
    const s = surface.current;
    if (s) { s.material = resolveMaterial(material); s.wake(); }
  }, [material]);
  // Any render may have changed what `step` aims for.
  useEffect(() => { surface.current?.wake(); });

  return { surface, fallback };
}
