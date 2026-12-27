import { useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

// Any number `Intl.NumberFormat` can write: money, a count with separators, a clock of minutes.
export default function Kinds() {
  const [n, setN] = useState(1);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 22 }}>
      <div className="row" style={{ gap: 44, alignItems: 'flex-end' }}>
        <LiquidDigits value={48 * n} format={{ style: 'currency', currency: 'USD' }} size={56} material="gold" />
        <LiquidDigits value={1280 * n * n} size={56} material="chromatic" />
        <LiquidDigits value={(n * 7) % 60} format={{ minimumIntegerDigits: 2 }} size={56} font="500 ui-monospace, Menlo, monospace" material="graphite" />
      </div>
      <div className="row">
        <LiquidButton size="sm" variant="outline" disabled={n <= 1} onClick={() => setN(n - 1)}>One fewer</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setN(n + 1)}>One more</LiquidButton>
      </div>
    </div>
  );
}
