import { useState } from 'react';
import { LiquidSlider, LiquidVessel } from 'liquid-metal-kit';

const DROP = 'path("M60 4 C74 34 108 58 108 86 A48 48 0 0 1 12 86 C12 58 46 34 60 4 Z")';
const SHIELD = 'path("M60 6 L110 24 V62 C110 92 88 110 60 116 C32 110 10 92 10 62 V24 Z")';

// Round, squared, a tube, or any outline of your own through `clip-path`.
export default function Shapes() {
  const [at, setAt] = useState(58);
  return (
    <div className="col" style={{ alignItems: 'center', width: '100%' }}>
      <div className="row" style={{ gap: 30, alignItems: 'flex-end' }}>
        <LiquidVessel label="Storage" value={at / 100} size={112} material="gold" />
        <LiquidVessel label="Storage" value={at / 100} size={112} radius={26} material="chromatic" />
        <LiquidVessel label="Storage" value={at / 100} size={120} radius={0} style={{ clipPath: DROP }} />
        <LiquidVessel label="Storage" value={at / 100} size={120} radius={0} material="graphite" style={{ clipPath: SHIELD }} />
        <LiquidVessel label="Storage" value={at / 100} radius={15} showValue={false} style={{ width: 30, height: 132 }} />
      </div>
      <LiquidSlider label="Filled" value={at} onChange={setAt} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
