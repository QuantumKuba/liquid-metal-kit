import { useState } from 'react';
import { flushSync } from 'react-dom';
import { floodPage, LiquidButton, LiquidTabs, type LiquidWaveName } from 'liquid-metal-kit';

type Way = 'flood' | LiquidWaveName;
const WAYS = (['flood', 'sweep', 'tide', 'pour', 'drops'] as const).map((value) => ({ value, label: value }));

export default function Turn() {
  const [way, setWay] = useState<Way>('sweep');
  const flip = () => document.documentElement.toggleAttribute('data-light');
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidTabs label="How the page turns" options={WAYS} value={way} onChange={setWay} />
      <LiquidButton size="lg" onClick={(e) => {
        void floodPage({
          wave: way === 'flood' ? undefined : way,
          from: way === 'flood' ? e.currentTarget : undefined,
          change: () => flushSync(flip),
        });
      }}>
        Turn the page
      </LiquidButton>
    </div>
  );
}
