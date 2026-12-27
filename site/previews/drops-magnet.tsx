import { useState } from 'react';
import { LiquidDrops, LiquidTabs } from 'liquid-metal-kit';

const POLES = [{ value: 'pull', label: 'Pull' }, { value: 'push', label: 'Push' }] as const;

// The pointer is a magnet. One pole draws the drops in, the other drives them off.
export default function Poles() {
  const [pole, setPole] = useState<'pull' | 'push'>('push');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidDrops magnet={pole} count={8} style={{ width: '100%', height: 240 }} />
      <LiquidTabs label="Pole" options={POLES} value={pole} onChange={setPole} />
    </div>
  );
}
