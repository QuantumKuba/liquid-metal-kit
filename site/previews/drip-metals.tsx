import { LiquidDrip, liquidMetal } from 'liquid-metal-kit';

const ROSE = liquidMetal({ accent: 'rose' });

// Each takes a metal of its own. A heavy rim drips slow and fat, a hairline quick and fine.
export default function Three() {
  return (
    <div className="row" style={{ gap: 28, alignItems: 'flex-start', marginBottom: 60 }}>
      <LiquidDrip material="gold" thickness={3} drop={13} rate={0.5} radius={36} style={{ width: 72, height: 72 }} />
      <LiquidDrip material="chromatic" rate={1.2} style={{ padding: '10px 18px' }}>Chromatic</LiquidDrip>
      <LiquidDrip material={ROSE} thickness={1} drop={6} rate={2} fall={40} radius={8} style={{ padding: '10px 18px' }}>Rose, a hairline</LiquidDrip>
    </div>
  );
}
