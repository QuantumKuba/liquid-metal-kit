import { useEffect, useState } from 'react';
import { LiquidBar, LiquidDigits } from 'liquid-metal-kit';

// The number and a bar together, counting by themselves.
export default function Loading() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDone((d) => (d >= 1 ? 0 : Math.min(1, d + 0.01 + Math.random() * 0.08))), 600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ width: 'min(300px, 100%)', gap: 14 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} size={48} />
      <LiquidBar label="Loading" value={done} />
    </div>
  );
}
