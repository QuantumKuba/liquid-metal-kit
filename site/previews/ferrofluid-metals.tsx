import { LiquidFerrofluid, liquidMetal } from 'liquid-metal-kit';

const VIOLET = liquidMetal({ accent: 'violet' });

// Few thick spikes or many fine ones, on a small drop or a large one.
export default function Kinds() {
  return (
    <div className="row" style={{ width: '100%', gap: 12 }}>
      <LiquidFerrofluid material="gold" spikes={5} size={0.3} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material="chromatic" spikes={11} size={0.42} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material={VIOLET} spikes={7} size={0.36} style={{ flex: '1 1 180px', height: 220 }} />
    </div>
  );
}
