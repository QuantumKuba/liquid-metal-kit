import { useState } from 'react';
import { LiquidDigits, LiquidTabs } from 'liquid-metal-kit';

const RANGES = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] as const;
const DISTANCE = { day: 8.4, week: 52.1, month: 214, year: 2480 };

// Hold the frame and drag it along: the distance melts from one figure into the next.
export default function Distance() {
  const [range, setRange] = useState<keyof typeof DISTANCE>('week');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <LiquidDigits value={DISTANCE[range]} size={64} />
        <span className="soft">km this {range}</span>
      </div>
      <LiquidTabs label="Range" size="lg" options={RANGES} value={range} onChange={setRange} />
    </div>
  );
}
