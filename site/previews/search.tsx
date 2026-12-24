import { useEffect, useState } from 'react';
import { LiquidSearch } from 'liquid-metal-kit';

const METALS = ['Mercury', 'Gallium', 'Indium', 'Silver', 'Gold', 'Tin', 'Copper', 'Titanium'];

export default function Metals() {
  const [text, setText] = useState('');
  const [found, setFound] = useState(METALS);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setBusy(true);
    const wait = setTimeout(() => {
      setFound(METALS.filter((m) => m.toLowerCase().includes(text.trim().toLowerCase())));
      setBusy(false);
    }, 900);
    return () => clearTimeout(wait);
  }, [text]);

  return (
    <div className="col" style={{ width: '100%', maxWidth: 420 }}>
      <LiquidSearch label="Search metals" placeholder="Search metals" value={text} onChange={setText} searching={busy} />
      <p aria-live="polite">{found.join(', ') || 'Nothing by that name'}</p>
    </div>
  );
}
