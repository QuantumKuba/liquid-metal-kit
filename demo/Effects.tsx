import { useMemo, useRef, useState } from 'react';
import { Code } from './Start';
import {
  gemSmoke, GEM_SMOKE_PRESETS, heatmap, HEATMAP_PRESETS, LiquidButton, LiquidGemSmoke, LiquidHeatmap, LiquidInput, LiquidMolten, LiquidSlider, LiquidTabs, molten, MOLTEN_PRESETS,
  type EffectShape, type GemSmokeSettings, type HeatmapSettings, type LiquidMaterial, type MoltenSettings,
} from '../src/liquid';

type Name = 'heatmap' | 'molten' | 'smoke';
type Dial = readonly [key: string, label: string, min: number, max: number];
const DIALS: Record<Name, readonly Dial[]> = {
  heatmap: [['contour', 'Edge heat', 0, 1], ['innerGlow', 'Inner glow', 0, 1], ['outerGlow', 'Outer glow', 0, 1], ['noise', 'Grain', 0, 1], ['angle', 'Angle', 0, 360]],
  molten: [['repetition', 'Bands', 1, 10], ['softness', 'Softness', 0, 1], ['shiftRed', 'Red shift', -3, 3], ['shiftBlue', 'Blue shift', -3, 3], ['distortion', 'Distortion', 0, 1], ['contour', 'Contour', 0, 1], ['angle', 'Angle', 0, 360]],
  smoke: [['innerDistortion', 'Swirl inside', 0, 1], ['outerDistortion', 'Swirl outside', 0, 1], ['innerGlow', 'Inner glow', 0, 1], ['outerGlow', 'Outer glow', 0, 1], ['offset', 'Offset', -1, 1], ['size', 'Smoke size', 0, 1], ['angle', 'Angle', 0, 360]],
};
const ABOUT: Record<Name, string> = {
  heatmap: 'Heat climbs through the shape in bands and glows past its edge. A pointer warms it.',
  molten: 'Hard chrome stripes that bend round the outline, with red and blue pulling apart.',
  smoke: 'Coloured smoke curling inside a cut gem. A pointer stirs it, a press puffs it.',
};
const PRESETS = { heatmap: HEATMAP_PRESETS, molten: MOLTEN_PRESETS, smoke: GEM_SMOKE_PRESETS } as unknown as Record<Name, Record<string, Record<string, number | string | readonly string[]>>>;
const QUOTE = 'M4 16a12 12 0 0 1 24 0v3c0 12-6 20-14 24.5a3.5 3.5 0 0 1-4.5-5.2c4-3 6.8-6.3 7.7-10.4A12 12 0 0 1 4 16zM36 16a12 12 0 0 1 24 0v3c0 12-6 20-14 24.500a3.500 3.500 0 0 1-4.500-5.200c4-3 6.8-6.3 7.7-10.4A12 12 0 0 1 36 16z';
type Source = 'mark' | 'text' | 'image' | EffectShape;
const title = (s: string) => s[0].toUpperCase() + s.slice(1);
const six = (c: string) => (/^#[\da-f]{6}/i.test(c) ? c.slice(0, 7) : '#ffffff');

/** Every effect with every setting, and one button that puts it on the whole kit. */
export function Effects({ wearing, wear }: { wearing: boolean; wear: (m: LiquidMaterial | null) => void }) {
  const [name, setName] = useState<Name>('heatmap'), [preset, setPreset] = useState('default'), [mine, setMine] = useState<Record<string, number | string | readonly string[]>>({});
  const [source, setSource] = useState<Source>('mark'), [text, setText] = useState('Liquid'), [file, setFile] = useState<File | null>(null), [speed, setSpeed] = useState(1);
  const picker = useRef<HTMLInputElement>(null);
  const settings = useMemo(() => ({ ...PRESETS[name][preset], ...mine }), [name, preset, mine]);
  const material = (n: Name, s: typeof settings, v: number): LiquidMaterial =>
    n === 'heatmap' ? heatmap({ ...(s as unknown as HeatmapSettings & { colors: string[] }), speed: v }) : n === 'smoke' ? gemSmoke({ ...(s as unknown as GemSmokeSettings & { colors: string[] }), speed: v }) : molten({ ...(s as unknown as MoltenSettings), speed: v });
  // While the kit wears the effect, every change shows on it at once.
  const apply = (n: Name, p: string, m: typeof mine, v = speed) => { setName(n); setPreset(p); setMine(m); setSpeed(v); if (wearing) wear(material(n, { ...PRESETS[n][p], ...m }, v)); };
  const set = (k: string, v: number | string | readonly string[]) => apply(name, preset, { ...mine, [k]: v });
  const colors = Array.isArray(settings.colors) ? settings.colors as readonly string[] : null, most = name === 'heatmap' ? 8 : 6;
  const from = source === 'mark' ? { path: QUOTE, viewBox: [64, 48] as const } : source === 'text' ? { text: text || ' ' } : source === 'image' && file ? { image: file } : { shape: source as EffectShape };
  const { colors: _c, shape: _s, scale: _z, ...plain } = settings;
  const shared = { className: 'fx-stage', speed, label: `${title(name)} effect`, ...from };
  // The settings on show as code to copy: the preset, and only what was changed.
  const fill = source === 'mark' ? 'path={logo} viewBox={[64, 48]}' : source === 'text' ? `text=${JSON.stringify(text || ' ')}` : source === 'image' ? 'image="/logo.svg"' : `shape="${source}"`;
  const changed = Object.entries(mine).map(([k, v]) => (typeof v === 'string' ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`));
  const code = [`<${{ heatmap: 'LiquidHeatmap', molten: 'LiquidMolten', smoke: 'LiquidGemSmoke' }[name]}`, fill, preset !== 'default' && `preset="${preset}"`, ...changed, speed !== 1 && `speed={${speed}}`, 'style={{ height: 320 }} />'].filter(Boolean).join('\n  ');
  return (
    <div className="parts effects" id="effects">
      <h2>Effects</h2>
      <p>Three ways to fill a shape: your logo, a word, a picture or a ready shape. Any part on this page can wear them too.</p>
      <div className="ctl">
        <LiquidTabs label="Effect" value={name} onChange={(n) => apply(n, n === 'smoke' ? 'opal' : 'default', {})} options={[{ value: 'heatmap', label: 'Heatmap' }, { value: 'molten', label: 'Liquid metal' }, { value: 'smoke', label: 'Gem smoke' }]} />
        <span className="soft">{ABOUT[name]}</span>
      </div>
      <div className="fx">
        <div>
          {name === 'heatmap' ? <LiquidHeatmap key="h" {...shared} {...(plain as Partial<HeatmapSettings>)} colors={colors ?? undefined} />
            : name === 'smoke' ? <LiquidGemSmoke key="s" {...shared} {...(plain as Partial<GemSmokeSettings>)} colors={colors ?? undefined} />
              : <LiquidMolten key="m" {...shared} {...(plain as Partial<MoltenSettings>)} />}
          <div className="ctl fill">
            <LiquidTabs label="What it fills" value={source} onChange={(s) => { if (s === 'image' && !file) picker.current?.click(); else setSource(s); }}
              options={(['mark', 'text', 'image', 'circle', 'diamond', 'daisy', 'drop', 'ring', 'metaballs'] as Source[]).map((s) => ({ value: s, label: s === 'image' ? 'Your picture' : title(s) }))} />
            <input ref={picker} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) { setFile(f); setSource('image'); } }} />
            {source === 'text' && <LiquidInput label="Word" value={text} onChange={(v) => setText(v.slice(0, 14))} style={{ width: 220 }} />}
            {source === 'image' && <button type="button" className="btn" onClick={() => picker.current?.click()}>Choose another</button>}
          </div>
        </div>
        <div className="dials">
          <LiquidTabs label="Preset" value={preset} onChange={(p) => apply(name, p, {})} options={Object.keys(PRESETS[name]).map((p) => ({ value: p, label: title(p) }))} />
          <div className="inks">
            {colors?.map((c, i) => <input key={i} type="color" aria-label={`Colour ${i + 1}`} value={six(c)} onChange={(e) => set('colors', colors.map((o, j) => (j === i ? e.target.value : o)))} />)}
            {colors && <><button type="button" className="btn" aria-label="Remove a colour" disabled={colors.length <= 2} onClick={() => set('colors', colors.slice(0, -1))}>−</button>
              <button type="button" className="btn" aria-label="Add a colour" disabled={colors.length >= most} onClick={() => set('colors', [...colors, '#ffffff'])}>+</button></>}
            {(['colorTint', 'colorInner', 'colorBack'] as const).filter((k) => typeof settings[k] === 'string').map((k) => <label key={k}><input type="color" value={six(settings[k] as string)} onChange={(e) => set(k, e.target.value)} /><span>{k === 'colorTint' ? 'Tint' : k === 'colorInner' ? 'Gem' : 'Behind'}</span></label>)}
          </div>
          <div className="sliders">
            {DIALS[name].map(([k, label, min, max]) => <LiquidSlider key={k} label={label} min={min} max={max} step={max > 10 ? 1 : 0.01} value={Number(settings[k])} onChange={(v) => set(k, v)} />)}
            <LiquidSlider label="Speed" min={0} max={3} step={0.05} value={speed} onChange={(v) => apply(name, preset, mine, v)} />
          </div>
          <div className="ctl">
            <LiquidButton size="lg" onClick={() => wear(wearing ? null : material(name, settings, speed))}>{wearing ? 'Back to metal' : 'Put it on every part'}</LiquidButton>
          </div>
        </div>
      </div>
      <details><summary>Code for this effect</summary><Code label="Code for this effect">{code}</Code></details>
    </div>
  );
}
