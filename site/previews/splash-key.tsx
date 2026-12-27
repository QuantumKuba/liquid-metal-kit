import { useState } from 'react';
import { LiquidCheckbox, LiquidSplash } from 'liquid-metal-kit';

const TASKS = ['Cast the mould', 'Pour the metal', 'Let it cool'];

// No press here: each box splashes from its middle when it becomes checked.
export default function Tasks() {
  const [done, setDone] = useState([true, false, false]);
  return (
    <div className="col" style={{ gap: 6 }}>
      {TASKS.map((task, i) => (
        <LiquidSplash key={task} press={false} splashKey={done[i]} count={done[i] ? 7 : 0} reach={46} drop={8} style={{ display: 'block' }}>
          <LiquidCheckbox checked={done[i]} onChange={(on) => setDone(done.map((d, k) => (k === i ? on : d)))}>{task}</LiquidCheckbox>
        </LiquidSplash>
      ))}
    </div>
  );
}
