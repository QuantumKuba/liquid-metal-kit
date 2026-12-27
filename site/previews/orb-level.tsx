import { useState } from 'react';
import { LiquidOrb, LiquidSlider } from 'liquid-metal-kit';

// The same sound level given to one that listens and one that speaks. Drag it up and down as a voice would go.
export default function Loudness() {
  const [loud, setLoud] = useState(55);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 12 }}>
      <div className="row" style={{ gap: 36 }}>
        <LiquidOrb state="listening" level={loud / 100} size={170} label="Listening" />
        <LiquidOrb state="speaking" level={loud / 100} size={170} label="Speaking" />
      </div>
      <LiquidSlider label="How loud" value={loud} onChange={setLoud} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
