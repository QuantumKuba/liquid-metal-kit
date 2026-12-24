import { useState } from 'react';
import { LIQUID_WAVES, LiquidButton, LiquidTabs, LiquidWave, type LiquidWaveName } from 'liquid-metal-kit';

const WAVES = (Object.keys(LIQUID_WAVES) as LiquidWaveName[]).map((value) => ({ value, label: value }));

export default function Views() {
  const [wave, setWave] = useState<LiquidWaveName>('sweep');
  const [open, setOpen] = useState(false);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave={wave} open={open} style={{ width: '100%', height: 320, borderRadius: 16 }}
        next={(
          <div className="view dusk">
            <h3>Order placed</h3>
            <p>It leaves the workshop tomorrow.</p>
            <LiquidButton onClick={() => setOpen(false)}>Go back</LiquidButton>
          </div>
        )}>
        <div className="view">
          <h3>One silver ring</h3>
          <p>Cast by hand in Kraków.</p>
          <LiquidButton onClick={() => setOpen(true)}>Place order</LiquidButton>
        </div>
      </LiquidWave>
      <LiquidTabs label="Wave" options={WAVES} value={wave} onChange={(w) => { setWave(w); setOpen(!open); }} />
    </div>
  );
}
