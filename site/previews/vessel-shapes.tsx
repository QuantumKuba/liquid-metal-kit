import { useState } from 'react';
import { LiquidSlider, LiquidVessel } from 'liquid-metal-kit';

// Round, squared or a tall tube, with the number or without it.
export default function Shapes() {
  const [at, setAt] = useState(58);
  return (
    <div className="col" style={{ alignItems: 'center', width: '100%' }}>
      <div className="row" style={{ gap: 32, alignItems: 'flex-end' }}>
        <LiquidVessel label="Storage" value={at / 100} size={96} material="gold" />
        <LiquidVessel label="Storage" value={at / 100} size={96} radius={22} material="chromatic" />
        <LiquidVessel label="Storage" value={at / 100} size={96} radius={14} showValue={false} style={{ width: 28, height: 132 }} />
        <LiquidVessel label="Storage" value={at / 100} size={48} material="graphite" />
      </div>
      <LiquidSlider label="Filled" value={at} onChange={setAt} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
