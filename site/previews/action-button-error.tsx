import { LiquidActionButton } from 'liquid-metal-kit';

async function connect() {
  await new Promise((done) => setTimeout(done, 1200));
  throw new Error('No connection');
}

export default function Failing() {
  return (
    <LiquidActionButton onAction={connect} onActionError={() => {}} pendingLabel="Connecting" errorLabel="Try again">
      Connect
    </LiquidActionButton>
  );
}
