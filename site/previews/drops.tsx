import { useState } from 'react';
import { LiquidButton, LiquidDrops } from 'liquid-metal-kit';

export default function Waiting() {
  const [active, setActive] = useState(true);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidDrops active={active} style={{ width: '100%', height: 220 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setActive(!active)}>{active ? 'Gather them' : 'Let them roam'}</LiquidButton>
    </div>
  );
}
