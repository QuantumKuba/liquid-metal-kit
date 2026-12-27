import { LiquidTrail } from 'liquid-metal-kit';

// A long fine tail, and a short heavy one.
export default function Tails() {
  return (
    <div className="row" style={{ width: '100%', gap: 16 }}>
      <LiquidTrail count={12} size={16} material="chromatic" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
      <LiquidTrail count={3} size={44} material="gold" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
    </div>
  );
}
