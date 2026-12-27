import { useState } from 'react';
import { LiquidButton, LiquidDrip } from 'liquid-metal-kit';

// No rim of its own: the drops come out from under a button that is metal already.
export default function Pour() {
  const [pouring, setPouring] = useState(true);
  return (
    <LiquidDrip thickness={0} rate={pouring ? 1.6 : 0} drop={11} fall={72} radius={24} style={{ marginBottom: 64 }}>
      <LiquidButton size="lg" radius={24} onClick={() => setPouring(!pouring)}>{pouring ? 'Stop the pour' : 'Pour again'}</LiquidButton>
    </LiquidDrip>
  );
}
