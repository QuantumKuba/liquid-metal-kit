import { useState } from 'react';
import { gemSmoke, heatmap, LiquidSlider, LiquidVessel, liquidMetal, molten } from 'liquid-metal-kit';

const LOOKS = [
  ['Gem smoke, opal', gemSmoke({ preset: 'opal' })], ['Gem smoke, fire', gemSmoke({ preset: 'fire' })],
  ['Heatmap, infra', heatmap({ preset: 'infra' })], ['Heatmap, aurora', heatmap({ preset: 'aurora' })],
  ['Molten, oil', molten({ preset: 'oil' })], ['Molten, stripes', molten({ preset: 'stripes' })],
  ['Ember', liquidMetal({ metal: 'gold', accent: ['#ff4d1c', '#ffb224'], accentAmount: 0.75 })], ['Ocean', liquidMetal({ metal: 'graphite', accent: ['#12c8ff', '#2453ff'], accentAmount: 0.8 })],
] as const;

// Fill it with anything the kit can pour: the three effects in their presets, or a metal mixed with colours of your own.
export default function Filled() {
  const [at, setAt] = useState(62);
  return (
    <div className="col" style={{ alignItems: 'center', width: '100%' }}>
      <div className="row" style={{ gap: 20 }}>
        {LOOKS.map(([name, look]) => (
          <div key={name} className="col" style={{ alignItems: 'center', gap: 8 }}>
            <LiquidVessel label={name} value={at / 100} size={104} material={look} />
            <span className="soft" style={{ fontSize: 13 }}>{name}</span>
          </div>
        ))}
      </div>
      <LiquidSlider label="Filled" value={at} onChange={setAt} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
