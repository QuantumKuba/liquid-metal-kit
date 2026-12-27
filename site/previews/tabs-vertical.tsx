import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const PLANS = [{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'studio', label: 'Studio' }, { value: 'company', label: 'Company' }] as const;

export default function Plan() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]['value']>('team');
  return <LiquidTabs label="Plan" orientation="vertical" name="plan" options={PLANS} value={plan} onChange={setPlan} style={{ width: 160 }} />;
}
