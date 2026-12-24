import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Autosave() {
  const [on, setOn] = useState(true);
  return (
    <div className="row">
      <span aria-hidden="true">Autosave</span>
      <LiquidSwitch label="Autosave" checked={on} onChange={setOn} size={36} />
    </div>
  );
}
