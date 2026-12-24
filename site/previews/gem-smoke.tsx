import { useState } from 'react';
import { GEM_SMOKE_PRESETS, LiquidGemSmoke, LiquidTabs } from 'liquid-metal-kit';

type Preset = keyof typeof GEM_SMOKE_PRESETS;
const PRESETS = (Object.keys(GEM_SMOKE_PRESETS) as Preset[]).map((value) => ({ value, label: value }));

export default function Smoke() {
  const [preset, setPreset] = useState<Preset>('opal');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidGemSmoke shape="diamond" preset={preset} style={{ width: '100%', height: 320, borderRadius: 16 }} />
      <LiquidTabs label="Preset" options={PRESETS} value={preset} onChange={setPreset} />
    </div>
  );
}
