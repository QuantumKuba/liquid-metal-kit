import { useState } from 'react';
import { LiquidSlider, LiquidWave } from 'liquid-metal-kit';

export default function Scrubbed() {
  const [at, setAt] = useState(45);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave="tide" scrub={at / 100} style={{ width: '100%', height: 260, borderRadius: 16 }}
        next={<div className="view dusk"><h3>High tide</h3></div>}>
        <div className="view"><h3>Low tide</h3></div>
      </LiquidWave>
      <LiquidSlider label="Tide" value={at} onChange={setAt} style={{ width: 260 }} />
    </div>
  );
}
