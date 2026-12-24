import { useState } from 'react';
import { LiquidMolten, LiquidTabs, MOLTEN_PRESETS } from 'liquid-metal-kit';

type Preset = keyof typeof MOLTEN_PRESETS;
const PRESETS = (Object.keys(MOLTEN_PRESETS) as Preset[]).map((value) => ({ value, label: value }));

export default function Molten() {
  const [preset, setPreset] = useState<Preset>('oil');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidMolten preset={preset} style={{ width: '100%', height: 320, borderRadius: 16 }} />
      <LiquidTabs label="Preset" options={PRESETS} value={preset} onChange={setPreset} />
    </div>
  );
}
