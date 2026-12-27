import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;

export default function Assistant() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <LiquidOrb state={state} size={220} />
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}
