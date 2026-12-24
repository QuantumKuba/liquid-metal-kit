import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const VIEWS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const;

export default function Calendar() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  return <LiquidTabs label="Calendar view" options={VIEWS} value={view} onChange={setView} />;
}
