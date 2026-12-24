import { LIQUID_ACCENTS, LiquidSlider, LiquidTabs } from 'liquid-metal-kit';
import { Code } from './Code';
import { useSite } from './site';

const METALS = [{ value: 'silver', label: 'Silver' }, { value: 'graphite', label: 'Graphite' }, { value: 'chromatic', label: 'Chromatic' }, { value: 'gold', label: 'Gold' }] as const;

/** Mixes the metal the whole site wears. */
export function Lab({ small = false }: { small?: boolean }) {
  const { metal, setMetal, accent, setAccent, amount, setAmount, worn } = useSite(), pair = accent ?? ['#19e6b1', '#5b6cff'];
  return (
    <div className={`lab${small ? ' small' : ''}`}>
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
      {!small && <Code file="metal.tsx" raw={`const metal = liquidMetal({\n  metal: '${metal}',${accent ? `\n  accent: ['${accent[0]}', '${accent[1]}'],\n  accentAmount: ${amount / 100},` : ''}\n});\n\n<LiquidTheme.Provider value={metal}>…</LiquidTheme.Provider>`} />}
      {small && <p>{worn ? 'The site wears an effect now. Choose a metal to take it off.' : 'Every part on this site wears it.'}</p>}
    </div>
  );
}
