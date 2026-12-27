import { LiquidDrip } from 'liquid-metal-kit';

export default function Furnace() {
  return (
    <LiquidDrip style={{ width: 'min(320px, 100%)', padding: 24, marginBottom: 56 }}>
      <h3>Fresh from the furnace</h3>
      <p>The rim is still wet. Drops gather along the lower edge and let go one by one.</p>
    </LiquidDrip>
  );
}
