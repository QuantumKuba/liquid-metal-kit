import { useState } from 'react';
import { LiquidSlider } from 'liquid-metal-kit';

export default function Volume() {
  const [volume, setVolume] = useState(40);
  return <LiquidSlider label="Volume" value={volume} onChange={setVolume} style={{ width: 300 }} />;
}
