import { useRef } from 'react';
import { LiquidButton, LiquidWave, type LiquidWaveHandle } from 'liquid-metal-kit';

export default function Follow() {
  const wave = useRef<LiquidWaveHandle>(null);
  return (
    <LiquidWave ref={wave} wave="crown" from="press" style={{ width: 'min(420px, 100%)', height: 220, borderRadius: 16 }}>
      <div className="view">
        <h3>Weekly letter</h3>
        <p>One idea about materials, every Friday.</p>
        <LiquidButton onClick={() => wave.current?.pulse()}>Follow</LiquidButton>
      </div>
    </LiquidWave>
  );
}
