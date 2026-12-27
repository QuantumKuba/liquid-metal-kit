import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const VIEWS = [
  { value: 'list', label: 'List', icon: icon('M3 4h10M3 8h10M3 12h10') },
  { value: 'board', label: 'Board', icon: icon('M3 3h4v10H3zM9 3h4v6H9z') },
  { value: 'chart', label: 'Chart', icon: icon('M3 13V8M8 13V3M13 13V6') },
] as const;

export default function Layout() {
  const [view, setView] = useState<'list' | 'board' | 'chart'>('board');
  return <LiquidTabs label="Layout" size="lg" options={VIEWS} value={view} onChange={setView} />;
}
