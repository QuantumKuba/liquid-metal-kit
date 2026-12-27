import { GEM_SMOKE_PRESETS, HEATMAP_PRESETS, LIQUID_ACCENTS, LiquidSlider, LiquidTabs, MOLTEN_PRESETS } from 'liquid-metal-kit';
import { Code } from './Code';
import { docHref, type Look, useSite } from './site';

const METALS = [{ value: 'silver', label: 'Silver' }, { value: 'graphite', label: 'Graphite' }, { value: 'chromatic', label: 'Chromatic' }, { value: 'gold', label: 'Gold' }] as const;
const KINDS = [{ value: 'metal', label: 'Metal' }, { value: 'heatmap', label: 'Heatmap' }, { value: 'molten', label: 'Molten' }, { value: 'smoke', label: 'Gem smoke' }] as const;
type Kind = (typeof KINDS)[number]['value'];
const CALL = { heatmap: 'heatmap', molten: 'molten', smoke: 'gemSmoke' } as const;
const ABOUT = { heatmap: 'Heat climbs through every part in bands of colour.', molten: 'Hard chrome stripes, with red and blue pulling apart.', smoke: 'Coloured smoke curling inside each part.' } as const;
const title = (s: string) => s[0].toUpperCase() + s.slice(1);
/** A preset's colours, or the greys of the page where it takes them from the theme. */
const inks = (c: unknown): readonly string[] => (Array.isArray(c) ? c as string[] : ['#33373b', '#e7e6df']);

/** What a preset looks like, as a small picture made of its own colours. */
const PRESETS: Record<Look['kind'], Record<string, string>> = {
  heatmap: Object.fromEntries(Object.entries(HEATMAP_PRESETS).map(([name, p]) => [name, `linear-gradient(160deg,${inks(p.colors).join(',')})`])),
  molten: Object.fromEntries(Object.entries(MOLTEN_PRESETS).map(([name, p]) => [name, `repeating-linear-gradient(${p.angle + 60}deg,${p.colorBack},${p.colorTint} ${Math.round(46 / p.repetition) + 8}%,${p.colorBack} ${Math.round(92 / p.repetition) + 16}%)`])),
  smoke: Object.fromEntries(Object.entries(GEM_SMOKE_PRESETS).map(([name, p]) => [name, `radial-gradient(circle at 35% 30%,${[...inks(p.colors)].reverse().join(',')},${p.colorBack})`])),
};
/** The preset each effect starts on: the one that shows it best on small parts. */
const FIRST: Record<Look['kind'], string> = { heatmap: 'infra', molten: 'oil', smoke: 'opal' };

/** Chooses what the whole site wears: a metal mixed here, or one of the effects in one of its presets. */
export function Lab({ small = false }: { small?: boolean }) {
  const { metal, setMetal, accent, setAccent, amount, setAmount, worn, wear, look, setLook } = useSite(), pair = accent ?? ['#19e6b1', '#5b6cff'];
  // An effect mixed in the studio is worn too, but is none of the presets.
  const kind: Kind = look?.kind ?? worn?.look?.kind ?? 'metal';
  const choose = (k: Kind) => { if (k === 'metal') wear(null); else setLook({ kind: k, preset: FIRST[k], speed: look?.speed ?? 1 }); };
  return (
    <div className={`lab${small ? ' small' : ''}`}>
      <LiquidTabs label="What the parts are made of" value={kind} onChange={choose} options={KINDS} />
      {kind === 'metal' ? <>
        <LiquidTabs label="Metal" value={metal} onChange={setMetal} options={METALS} />
        <div className="swatches" role="group" aria-label="Accent colours">
          <button type="button" className="sw none" aria-label="No accent" aria-pressed={accent === null} onClick={() => setAccent(null)} />
          {Object.entries(LIQUID_ACCENTS).map(([name, c]) => <button key={name} type="button" className="sw" aria-label={name} aria-pressed={accent?.join() === c.join()} onClick={() => setAccent(c)} style={{ background: `linear-gradient(135deg,${c[0]} 20%,${c[1]} 80%)` }} />)}
          <span className="own">
            <input type="color" aria-label="First accent colour" value={pair[0]} onChange={(e) => setAccent([e.target.value, pair[1]])} />
            <input type="color" aria-label="Second accent colour" value={pair[1]} onChange={(e) => setAccent([pair[0], e.target.value])} />
          </span>
        </div>
        <LiquidSlider label="Accent strength" value={amount} onChange={setAmount} disabled={accent === null} />
      </> : <>
        <div className="looks" role="group" aria-label={`${title(kind)} presets`}>
          {Object.entries(PRESETS[kind]).map(([name, picture]) => (
            <button key={name} type="button" className="look" aria-pressed={look?.kind === kind && look.preset === name} onClick={() => setLook({ kind, preset: name, speed: look?.speed ?? 1 })}>
              <span style={{ background: picture }} />{title(name)}
            </button>
          ))}
        </div>
        <LiquidSlider label="Speed" min={0} max={200} step={5} value={Math.round((look?.speed ?? 1) * 100)} disabled={!look} onChange={(v) => look && setLook({ ...look, speed: v / 100 })} />
        <p>{look ? ABOUT[kind] : 'Mixed in the studio.'} <a href={docHref('effects-studio')}>Every setting is in the Effects studio.</a></p>
      </>}
      {!small && <Code file="look.tsx" raw={look
        ? `const look = ${CALL[look.kind]}({ preset: '${look.preset}'${look.speed === 1 ? '' : `, speed: ${look.speed}`} });\n\n<LiquidTheme.Provider value={look}>…</LiquidTheme.Provider>`
        : `const metal = liquidMetal({\n  metal: '${metal}',${accent ? `\n  accent: ['${accent[0]}', '${accent[1]}'],\n  accentAmount: ${amount / 100},` : ''}\n});\n\n<LiquidTheme.Provider value={metal}>…</LiquidTheme.Provider>`} />}
      {small && kind === 'metal' && <p>Every part on this site wears it.</p>}
    </div>
  );
}
