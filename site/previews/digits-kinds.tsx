import { useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

// Any number `Intl.NumberFormat` can write. A price, a count with its separator, and two places that always show.
export default function Kinds() {
  const [n, setN] = useState(1);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 26 }}>
      <div className="row" style={{ gap: 48, alignItems: 'flex-end' }}>
        <LiquidDigits value={48 * n} format={{ style: 'currency', currency: 'USD' }} size={52} material="gold" />
        <LiquidDigits value={1280 * n * n} size={52} material="chromatic" />
        <LiquidDigits value={(n * 7) % 60} format={{ minimumIntegerDigits: 2 }} size={52} material="graphite" mould={false} />
      </div>
      <div className="row">
        <LiquidButton size="sm" variant="outline" disabled={n <= 1} onClick={() => setN(n - 1)}>One fewer</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setN(n + 1)}>One more</LiquidButton>
      </div>
    </div>
  );
}
