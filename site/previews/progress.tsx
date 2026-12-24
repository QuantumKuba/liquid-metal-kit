import { useState } from 'react';
import { LiquidButton, LiquidProgress } from 'liquid-metal-kit';

export default function Upload() {
  const [done, setDone] = useState<number | null>(0.35);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidProgress label="Upload" value={done} size={120} thickness={9}>
        <b>{done === null ? '' : `${Math.round(done * 100)}%`}</b>
      </LiquidProgress>
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done === null || done >= 1 ? 0.1 : Math.min(1, done + 0.3))}>Add 30%</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(null)}>Unknown total</LiquidButton>
      </div>
    </div>
  );
}
