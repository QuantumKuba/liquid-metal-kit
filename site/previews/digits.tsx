import { useEffect, useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

export default function Percent() {
  const [done, setDone] = useState(0.42), [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setDone((d) => { if (d >= 1) setRunning(false); return Math.min(1, d + 0.04 + Math.random() * 0.07); }), 800);
    return () => clearInterval(t);
  }, [running]);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={104} />
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0 : Math.min(1, done + 0.17))}>{done >= 1 ? 'Empty it' : 'Add 17%'}</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => { if (done >= 1) setDone(0); setRunning(!running); }}>{running ? 'Pause' : done >= 1 ? 'Start again' : 'Run to the end'}</LiquidButton>
      </div>
    </div>
  );
}
