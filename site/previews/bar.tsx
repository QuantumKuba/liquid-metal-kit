import { useState } from 'react';
import { LiquidBar, LiquidButton } from 'liquid-metal-kit';

export default function Download() {
  const [done, setDone] = useState(0.3);
  return (
    <div className="col" style={{ width: 'min(400px, 100%)' }}>
      <LiquidBar label="Download" value={done} height={12} />
      <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0.05 : Math.min(1, done + 0.32))} style={{ alignSelf: 'center' }}>Jump ahead</LiquidButton>
    </div>
  );
}
