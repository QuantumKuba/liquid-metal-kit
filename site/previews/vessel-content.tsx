import { useState } from 'react';
import { LiquidButton, LiquidVessel } from 'liquid-metal-kit';

const GOAL = 8;

// Your own words on the float, a float that stays in the middle, and a track in a colour of yours.
export default function Glasses() {
  const [had, setHad] = useState(3);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <div className="row" style={{ gap: 32 }}>
        <LiquidVessel label="Water today" value={had / GOAL} size={136}>{had} of {GOAL}</LiquidVessel>
        <LiquidVessel label="Water today" value={had / GOAL} size={136} radius={30} float={false} material="chromatic" track="rgba(91,108,255,.22)">
          <b style={{ fontSize: 26 }}>{had}</b>
        </LiquidVessel>
      </div>
      <div className="row">
        <LiquidButton size="sm" variant="outline" disabled={had <= 0} onClick={() => setHad(had - 1)}>One fewer</LiquidButton>
        <LiquidButton size="sm" variant="outline" disabled={had >= GOAL} onClick={() => setHad(had + 1)}>Drink a glass</LiquidButton>
      </div>
    </div>
  );
}
