import { useState } from 'react';
import { LiquidOrb, LiquidTabs } from 'liquid-metal-kit';

const STATES = [{ value: 'idle', label: 'Resting' }, { value: 'listening', label: 'Listening' }, { value: 'thinking', label: 'Thinking' }, { value: 'speaking', label: 'Speaking' }] as const;
const VARIANTS = [['drop', 'Drop'], ['ferrofluid', 'Ferrofluid'], ['drops', 'Drops']] as const;

// The three variants in the same state, each keeping its own rhythm as a voice would.
export default function Variants() {
  const [state, setState] = useState<(typeof STATES)[number]['value']>('listening');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 14 }}>
      <div className="row" style={{ gap: 20 }}>
        {VARIANTS.map(([variant, name]) => (
          <div key={variant} className="col" style={{ alignItems: 'center', gap: 2 }}>
            <LiquidOrb variant={variant} state={state} size={184} label={name} />
            <span className="soft" style={{ fontSize: 13 }}>{name}</span>
          </div>
        ))}
      </div>
      <LiquidTabs label="What the assistant is doing" options={STATES} value={state} onChange={setState} />
    </div>
  );
}
