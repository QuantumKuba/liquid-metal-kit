import { useState } from 'react';
import { LiquidButton, LiquidCounter } from 'liquid-metal-kit';

export default function Total() {
  const [total, setTotal] = useState(1284.5);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidCounter value={total} format={{ style: 'currency', currency: 'EUR' }} style={{ fontSize: 44, fontWeight: 600 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setTotal(total + 137.25)}>Add one more</LiquidButton>
    </div>
  );
}
