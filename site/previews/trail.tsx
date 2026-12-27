import { LiquidTrail } from 'liquid-metal-kit';

export default function Follow() {
  return (
    <LiquidTrail style={{ width: '100%', height: 260, borderRadius: 12 }}>
      <p style={{ position: 'absolute', inset: 'auto 0 14px', textAlign: 'center' }}>Move the pointer across</p>
    </LiquidTrail>
  );
}
