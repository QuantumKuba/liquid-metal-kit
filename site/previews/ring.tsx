import { useState } from 'react';
import { LiquidButton, LiquidRing } from 'liquid-metal-kit';

export default function Reading() {
  const [busy, setBusy] = useState(true);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidRing flowing={busy} thickness={2} radius={12} style={{ padding: '18px 24px' }}>
        {busy ? 'Reading the file' : 'The file is ready'}
      </LiquidRing>
      <LiquidButton variant="outline" size="sm" onClick={() => setBusy(!busy)}>{busy ? 'Finish' : 'Start again'}</LiquidButton>
    </div>
  );
}
