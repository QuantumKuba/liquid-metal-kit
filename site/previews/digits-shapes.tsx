import { LiquidDigits } from 'liquid-metal-kit';

const all = { useGrouping: false };

// The kit's own round numerals, and the same number set in a font of yours.
export default function Shapes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 30 }}>
      <LiquidDigits value={1234567890} format={all} size={64} />
      <LiquidDigits value={1234567890} format={all} size={64} font="900 ui-rounded, system-ui" material="gold" />
      <LiquidDigits value={1234567890} format={all} size={64} font="200 Helvetica Neue, Arial, sans-serif" material="chromatic" />
    </div>
  );
}
