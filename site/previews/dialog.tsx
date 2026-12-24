import { useState } from 'react';
import { LiquidButton, LiquidDialog, LiquidInput } from 'liquid-metal-kit';

export default function Rename() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Spring launch');
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Rename project</LiquidButton>
      <LiquidDialog open={open} onClose={() => setOpen(false)} title="Rename project">
        {(close) => (
          <div className="col">
            <LiquidInput label="Name" value={name} onChange={setName} />
            <LiquidButton onClick={close}>Save name</LiquidButton>
          </div>
        )}
      </LiquidDialog>
    </>
  );
}
