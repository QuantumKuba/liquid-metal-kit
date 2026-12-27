import { useEffect, useState } from 'react';
import { LiquidButton, LiquidSwitch, LiquidVessel } from 'liquid-metal-kit';

export default function Upload() {
  const [done, setDone] = useState(0.35), [running, setRunning] = useState(false), [number, setNumber] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setDone((d) => { if (d >= 1) setRunning(false); return Math.min(1, d + 0.03 + Math.random() * 0.05); }), 420);
    return () => clearInterval(t);
  }, [running]);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidVessel label="Upload" value={done} size={156} showValue={number} />
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(Math.min(1, done + 0.2))}>Add 20%</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => { if (done >= 1) setDone(0); setRunning(!running); }}>{running ? 'Pause' : done >= 1 ? 'Start again' : 'Run to the end'}</LiquidButton>
        <label className="row" style={{ gap: 10 }}><LiquidSwitch label="Show the number" checked={number} onChange={setNumber} size={22} /><span className="soft">Show the number</span></label>
      </div>
    </div>
  );
}
