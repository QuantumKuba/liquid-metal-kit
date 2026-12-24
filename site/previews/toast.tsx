import { LiquidButton, liquidToast } from 'liquid-metal-kit';

// <LiquidToaster /> stands once near the root of the app.
export default function Notify() {
  return (
    <LiquidButton size="lg" onClick={() => {
      liquidToast('Export ready', { description: '24 pages, 3 MB', action: { label: 'Open', onClick: () => {} } });
    }}>
      Export
    </LiquidButton>
  );
}
