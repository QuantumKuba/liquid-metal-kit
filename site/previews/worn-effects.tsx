import { gemSmoke, heatmap, LiquidButton, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

export default function Worn() {
  return (
    <div className="row">
      <LiquidButton size="lg" material={smoke}>Gem smoke</LiquidButton>
      <LiquidButton size="lg" material={heat}>Heatmap</LiquidButton>
      <LiquidButton size="lg" material={oil}>Molten</LiquidButton>
    </div>
  );
}
