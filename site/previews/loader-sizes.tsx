import { LiquidLoader } from 'liquid-metal-kit';

// From the size of a line of text to the size of a page, each in a metal of its own.
export default function Sizes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" size={20} />
        <LiquidLoader label="Loading" size={36} material="gold" />
        <LiquidLoader label="Loading" size={72} material="chromatic" />
      </div>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" variant="beads" size={20} />
        <LiquidLoader label="Loading" variant="beads" size={36} material="gold" />
        <LiquidLoader label="Loading" variant="beads" size={72} material="chromatic" />
      </div>
    </div>
  );
}
