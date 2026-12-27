import { LiquidCard, LiquidLoader } from 'liquid-metal-kit';

// Beside the words that say what is being waited for.
export default function Inline() {
  return (
    <LiquidCard style={{ width: 'min(340px, 100%)' }}>
      <div className="row apart">
        <div><h3>Reading 214 pages</h3><p>This takes about a minute.</p></div>
        <LiquidLoader label="Reading" variant="beads" size={30} />
      </div>
    </LiquidCard>
  );
}
