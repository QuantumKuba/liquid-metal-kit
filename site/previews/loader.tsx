import { LiquidLoader } from 'liquid-metal-kit';

export default function Waiting() {
  return (
    <div className="row" style={{ gap: 72 }}>
      <LiquidLoader label="Loading your library" size={56} />
      <LiquidLoader label="Sending" variant="beads" size={56} />
    </div>
  );
}
