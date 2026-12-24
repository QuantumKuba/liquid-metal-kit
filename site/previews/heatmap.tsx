import { useState } from 'react';
import { HEATMAP_PRESETS, LiquidHeatmap, LiquidTabs } from 'liquid-metal-kit';

type Preset = keyof typeof HEATMAP_PRESETS;
const PRESETS = (Object.keys(HEATMAP_PRESETS) as Preset[]).map((value) => ({ value, label: value }));

export default function Heat() {
  const [preset, setPreset] = useState<Preset>('infra');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidHeatmap text="metal" font="800 Inter" preset={preset} outerGlow={0.7} style={{ width: '100%', height: 320, borderRadius: 16 }} />
      <LiquidTabs label="Preset" options={PRESETS} value={preset} onChange={setPreset} />
    </div>
  );
}
