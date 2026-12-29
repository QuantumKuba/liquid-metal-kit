import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Loose() {
  const [wifi, setWifi] = useState(true), [quiet, setQuiet] = useState(false);
  return (
    <div className="row" style={{ gap: 36 }}>
      <LiquidSwitch variant="bead" label="Wi-Fi" checked={wifi} onChange={setWifi} size={48} />
      <LiquidSwitch variant="bead" label="Do not disturb" checked={quiet} onChange={setQuiet} size={36} material="gold" />
    </div>
  );
}
