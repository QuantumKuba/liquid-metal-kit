import { LiquidActionButton } from 'liquid-metal-kit';

const publish = () => new Promise((done) => setTimeout(done, 1800));

export default function Publish() {
  return (
    <LiquidActionButton onAction={publish} pendingLabel="Publishing" successLabel="Published">
      Publish page
    </LiquidActionButton>
  );
}
