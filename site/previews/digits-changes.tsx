import { useEffect, useState } from 'react';
import { LiquidDigits, LiquidTabs, type LiquidDigitsChange } from 'liquid-metal-kit';

const WAYS = [
  { value: 'pour', label: 'Pour' }, { value: 'bead', label: 'Bead' }, { value: 'whirl', label: 'Whirl' },
  { value: 'melt', label: 'Melt' }, { value: 'burst', label: 'Burst' }, { value: 'spikes', label: 'Spikes' },
] as const satisfies ReadonlyArray<{ value: LiquidDigitsChange; label: string }>;

// One number, six ways to become the next.
export default function Changes() {
  const [way, setWay] = useState<LiquidDigitsChange>('burst'), [n, setN] = useState(2048);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v * 7 + 1361) % 9000 + 1000), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 56 }}>
      <LiquidDigits value={n} format={{ useGrouping: false }} change={way} size={112} />
      <LiquidTabs label="How the number changes" value={way} onChange={setWay} options={WAYS} />
    </div>
  );
}
