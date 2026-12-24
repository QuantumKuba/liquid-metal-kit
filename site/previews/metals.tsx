import { LiquidButton, LiquidTheme } from 'liquid-metal-kit';

const METALS = ['silver', 'graphite', 'chromatic', 'gold'] as const;

export default function Metals() {
  return (
    <div className="row">
      {METALS.map((metal) => (
        <LiquidTheme.Provider key={metal} value={metal}>
          <LiquidButton size="lg">{metal}</LiquidButton>
        </LiquidTheme.Provider>
      ))}
    </div>
  );
}
