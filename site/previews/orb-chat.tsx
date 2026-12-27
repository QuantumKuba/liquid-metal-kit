import { useEffect, useState } from 'react';
import { LiquidOrb } from 'liquid-metal-kit';

const TURNS = [['listening', 'What should I cook tonight?', 2600], ['thinking', '', 1800], ['speaking', 'You have eggs, rice and spring onions. Fried rice takes ten minutes.', 3600], ['idle', '', 1600]] as const;

// A whole turn of a conversation, looping: it listens, thinks, answers, and rests.
export default function Conversation() {
  const [at, setAt] = useState(0), [state, words, wait] = TURNS[at];
  useEffect(() => {
    const t = setTimeout(() => setAt((at + 1) % TURNS.length), wait);
    return () => clearTimeout(t);
  }, [at, wait]);
  return (
    <div className="row" style={{ gap: 20, flexWrap: 'nowrap', width: 'min(460px, 100%)', justifyContent: 'flex-start' }}>
      <LiquidOrb state={state} size={96} />
      <p style={{ minHeight: 52, margin: 0 }} aria-live="polite">{words || (state === 'thinking' ? 'Thinking' : 'Say something')}</p>
    </div>
  );
}
