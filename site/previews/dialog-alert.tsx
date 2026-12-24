import { useState } from 'react';
import { LiquidButton, LiquidDialog } from 'liquid-metal-kit';

export default function Delete() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Delete project</LiquidButton>
      <LiquidDialog alert open={open} onClose={() => setOpen(false)} title="Delete this project?">
        {(close) => (
          <>
            <p>Its 14 files go with it.</p>
            <div className="row" style={{ marginTop: 20 }}>
              <LiquidButton variant="outline" onClick={close}>Keep it</LiquidButton>
              <LiquidButton onClick={close}>Delete project</LiquidButton>
            </div>
          </>
        )}
      </LiquidDialog>
    </>
  );
}
