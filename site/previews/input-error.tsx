import { useState } from 'react';
import { LiquidButton, LiquidInput } from 'liquid-metal-kit';

export default function Checked() {
  const [name, setName] = useState('a b');
  const [error, setError] = useState<string>();
  return (
    <form className="col" onSubmit={(e) => {
      e.preventDefault();
      setError(/^\w{3,}$/.test(name) ? undefined : 'Use at least 3 letters or numbers.');
    }}>
      <LiquidInput label="Username" value={name} error={error} onChange={(v) => { setName(v); setError(undefined); }} style={{ width: 300 }} />
      <LiquidButton type="submit">Check</LiquidButton>
    </form>
  );
}
