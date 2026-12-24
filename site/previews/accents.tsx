import { LIQUID_ACCENTS, LiquidButton, liquidMetal } from 'liquid-metal-kit';

// Made once, outside the component, so it does not change on every render.
const MIXES = Object.entries(LIQUID_ACCENTS).map(([name, accent]) => [name, liquidMetal({ accent, accentAmount: 0.55 })] as const);

export default function Accents() {
  return (
    <div className="row">
      {MIXES.map(([name, material]) => <LiquidButton key={name} size="lg" material={material}>{name}</LiquidButton>)}
    </div>
  );
}
