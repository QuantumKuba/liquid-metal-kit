/**
 * The pictures in the README and the preview image, drawn by the kit itself.
 * Development only: open /shots.html?scene=banner, or run scripts/shoot.mjs to save them into docs/.
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { createRoot } from 'react-dom/client';
import {
  gemSmoke, heatmap, LIQUID_ACCENTS, LiquidBar, LiquidButton, LiquidCheckbox, LiquidCounter, LiquidProgress, LiquidSlider, LiquidSwitch, LiquidTabs, LiquidTheme, liquidMetal, molten,
  type LiquidMaterialProp,
} from 'liquid-metal-kit';
import { Logo } from './Logo';
import './site.css';

const AURORA = liquidMetal({ accent: LIQUID_ACCENTS.aurora, accentAmount: 0.35 });
const stage = (width: number, height: number, more?: CSSProperties): CSSProperties => ({ position: 'relative', width, height, overflow: 'hidden', background: '#080a0a', color: '#eceeef', ...more });

/** Copies the mark's canvas every frame: once blurred as its glow, once upside down as its reflection. */
function Echo({ of, size }: { of: RefObject<HTMLElement | null>; size: number }) {
  const glow = useRef<HTMLCanvasElement>(null), floor = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let raf = 0;
    const draw = () => {
      const from = of.current?.querySelector<HTMLCanvasElement>('span canvas');
      for (const cv of [glow.current, floor.current]) {
        const ctx = cv?.getContext('2d');
        if (!from || !cv || !ctx || !from.width) continue;
        if (cv.width !== from.width) { cv.width = from.width; cv.height = from.height; }
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.drawImage(from, 0, 0);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [of]);
  const box = size * 1.2, at: CSSProperties = { position: 'absolute', left: '50%', width: box, height: box, marginLeft: -box / 2, pointerEvents: 'none' };
  const fade = 'linear-gradient(to top,#000,transparent 58%)';
  return (
    <>
      <canvas ref={glow} style={{ ...at, top: -size * 0.1, filter: `blur(${size * 0.42}px) saturate(1.6)`, opacity: 0.55, transform: 'scale(1.9)' }} />
      <canvas ref={floor} style={{ ...at, top: size * 0.985, transform: 'scaleY(-1)', opacity: 0.38, filter: `blur(${size * 0.012}px)`, WebkitMaskImage: fade, maskImage: fade }} />
    </>
  );
}

/** The mark, its name and one line about it. The mark gathers into one drop, which splits again. */
function Lockup({ size, title, line, gap, play = true }: { size: number; title: number; line: number; gap: number; play?: boolean }) {
  const [formed, setFormed] = useState(true), mark = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!play) return;
    const a = setTimeout(() => setFormed(false), 2400), b = setTimeout(() => setFormed(true), 3250);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [play]);
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'grid', placeContent: 'center', justifyItems: 'center' }}>
      <div ref={mark} style={{ position: 'relative', width: size, height: size }}>
        <Echo of={mark} size={size} />
        <Logo size={size} formed={formed} material={AURORA} />
      </div>
      <div style={{ position: 'relative', font: `600 ${title}px/1 Inter`, letterSpacing: '-0.035em', marginTop: gap }}>Liquid metal kit</div>
      <div style={{ position: 'relative', font: `400 ${line}px/1 Inter`, color: '#9ba1a6', marginTop: title * 0.42 }}>React components made of liquid metal</div>
    </div>
  );
}

const METALS: ReadonlyArray<readonly [string, LiquidMaterialProp]> = [
  ['silver', 'silver'], ['graphite', 'graphite'], ['chromatic', 'chromatic'], ['gold', 'gold'], ['aurora', AURORA],
  ['ember', liquidMetal({ metal: 'graphite', accent: LIQUID_ACCENTS.ember, accentAmount: 0.5 })], ['orchid', liquidMetal({ accent: LIQUID_ACCENTS.orchid, accentAmount: 0.45 })],
  ['heatmap()', heatmap({ preset: 'infra' })], ['molten()', molten({ preset: 'oil' })], ['gemSmoke()', gemSmoke({ preset: 'opal' })],
];
/** One mark in every metal, with accents, and wearing the three effects. */
function Metals() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', rowGap: 30, padding: '38px 20px 30px', justifyItems: 'center' }}>
      {METALS.map(([name, material]) => (
        <div key={name} style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
          <Logo size={84} material={material} />
          <code style={{ fontSize: 12.5, color: '#9ba1a6' }}>{name}</code>
        </div>
      ))}
    </div>
  );
}

const VIEWS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const;
const cell: CSSProperties = { display: 'grid', placeItems: 'center', alignContent: 'center', gap: 16, background: '#0e1112', border: '1px solid #1d2123', borderRadius: 14, fontSize: 14 };
/** Six parts at work. Everything repeats every eight beats, so the picture loops. */
function Parts() {
  const [beat, setBeat] = useState(0), save = useRef<HTMLDivElement>(null), b = beat % 8;
  useEffect(() => { const id = setInterval(() => setBeat((n) => n + 1), 900); return () => clearInterval(id); }, []);
  useEffect(() => { if (b === 1) save.current?.querySelector('button')?.click(); }, [b]);
  const done = [0.1, 0.1, 0.4, 0.4, 0.7, 0.7, 1, 1][b];
  return (
    <LiquidTheme.Provider value={AURORA}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridAutoRows: '1fr', gap: 12, padding: 12, height: '100%' }}>
        <div ref={save} style={cell}><LiquidButton size="lg" onClick={() => new Promise((ok) => setTimeout(ok, 2600))}>Save changes</LiquidButton></div>
        <div style={cell}><LiquidTabs label="View" options={VIEWS} value={VIEWS[[1, 1, 2, 2, 0, 0, 1, 1][b]].value} onChange={() => {}} /></div>
        <div style={cell}>
          <div className="row"><span>Autosave</span><LiquidSwitch label="Autosave" checked={b >= 3 && b < 7} onChange={() => {}} size={36} /></div>
          <LiquidCheckbox checked={b >= 5} onChange={() => {}}>By email</LiquidCheckbox>
        </div>
        <div style={cell}><LiquidProgress label="Upload" value={done} size={104} thickness={9}><b>{Math.round(done * 100)}%</b></LiquidProgress></div>
        <div style={cell}>
          <LiquidCounter value={1284.5 + 137.25 * [0, 0, 1, 1, 2, 3, 3, 0][b]} format={{ style: 'currency', currency: 'EUR' }} style={{ fontSize: 34, fontWeight: 600 }} />
          <LiquidBar label="Download" value={[0.08, 0.08, 0.08, 0.45, 0.45, 0.8, 0.8, 0.8][b]} height={10} style={{ width: 190 }} />
        </div>
        <div style={cell}><LiquidSlider label="Volume" value={[30, 30, 30, 30, 72, 72, 50, 50][b]} onChange={() => {}} style={{ width: 200 }} /></div>
      </div>
    </LiquidTheme.Provider>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  banner: () => <div id="shot" style={stage(800, 360, { borderRadius: 20 })}><Lockup size={124} title={42} line={16} gap={44} /></div>,
  og: () => <div id="shot" style={stage(1200, 630)}><Lockup size={210} title={76} line={28} gap={76} play={false} /></div>,
  metals: () => <div id="shot" style={stage(800, 330, { borderRadius: 20 })}><Metals /></div>,
  parts: () => <div id="shot" className="lm" style={stage(800, 380, { borderRadius: 20 })}><Parts /></div>,
};

function Shots() {
  const scene = new URLSearchParams(location.search).get('scene') ?? 'banner';
  return <div style={{ display: 'grid', placeItems: 'start', padding: 24, background: '#0d1117', minHeight: '100vh' }}>{(SCENES[scene] ?? SCENES.banner)()}</div>;
}
void document.fonts.load('600 40px Inter').then(() => createRoot(document.getElementById('root') as HTMLElement).render(<Shots />));
