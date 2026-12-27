import { useState } from 'react';
import { LiquidActionButton, LiquidButton } from 'liquid-metal-kit';

const pay = () => new Promise((done) => setTimeout(done, 1400));

// The price and the button side by side. `resetKey` splits the drop off again for the next order.
export default function Pay() {
  const [order, setOrder] = useState(0), [paid, setPaid] = useState(false);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <b style={{ fontSize: 40, letterSpacing: '-.02em' }}>{paid ? 'Paid' : '$48.00'}</b>
      <LiquidActionButton resetKey={order} resetAfter={0} material="gold" pendingLabel="Paying" successLabel="Paid" onAction={() => pay().then(() => setPaid(true))}>
        Pay now
      </LiquidActionButton>
      {paid
        ? <LiquidButton size="sm" variant="outline" onClick={() => { setPaid(false); setOrder(order + 1); }}>Back to the order</LiquidButton>
        : <span className="soft">Two tickets, Friday at 20:00</span>}
    </div>
  );
}
