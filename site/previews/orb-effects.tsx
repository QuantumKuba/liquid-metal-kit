import { gemSmoke, heatmap, LiquidOrb, liquidMetal, molten } from 'liquid-metal-kit';

const LOOKS = [
  ['Gold', 'gold'], ['Orchid', liquidMetal({ metal: 'graphite', accent: ['#ff4fa3', '#8a4dff'], accentAmount: 0.7 })],
  ['Gem smoke, opal', gemSmoke({ preset: 'opal' })], ['Gem smoke, fire', gemSmoke({ preset: 'fire' })],
  ['Heatmap, infra', heatmap({ preset: 'infra' })], ['Heatmap, aurora', heatmap({ preset: 'aurora' })],
  ['Molten, oil', molten({ preset: 'oil' })], ['Molten, stripes', molten({ preset: 'stripes' })],
] as const;

// One voice in eight looks: two metals, and the three effects in two of their presets each.
export default function Looks() {
  return (
    <div className="row" style={{ gap: 18 }}>
      {LOOKS.map(([name, look], i) => (
        <div key={name} className="col" style={{ alignItems: 'center', gap: 4 }}>
          <LiquidOrb state={i % 2 === 0 ? 'speaking' : 'listening'} material={look} size={132} label={name} />
          <span className="soft" style={{ fontSize: 13 }}>{name}</span>
        </div>
      ))}
    </div>
  );
}
