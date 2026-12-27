import { useState } from 'react';
import { LiquidFerrofluid, LiquidSlider } from 'liquid-metal-kit';

// A magnet placed by you: slide it in from the right, and choose how strong it is.
export default function Placed() {
  const [near, setNear] = useState(70), [strength, setStrength] = useState(100);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidFerrofluid material="graphite" spikes={11} strength={strength / 100} magnet={{ x: 1.02 - near * 0.0045, y: 0.5 }} style={{ width: '100%', height: 260 }} />
      <div className="row" style={{ width: 'min(520px, 100%)', gap: 24 }}>
        <LiquidSlider label="How near" value={near} onChange={setNear} style={{ flex: '1 1 200px' }} />
        <LiquidSlider label="Strength" value={strength} onChange={setStrength} style={{ flex: '1 1 200px' }} />
      </div>
    </div>
  );
}
