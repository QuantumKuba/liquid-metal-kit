import { LiquidMagnet, LiquidMark } from 'liquid-metal-kit';

const STAR = 'M12 1l3.2 7.4 8 .7-6.1 5.3 1.9 7.9L12 18.1 5 22.300l1.900-7.900L.8 9.100l8-.700z';

// The further it reaches and the harder it pulls, the earlier and the further each one comes.
export default function Strength() {
  return (
    <div className="row" style={{ gap: 56 }}>
      {[[50, 6], [90, 16], [150, 34]].map(([reach, pull]) => (
        <div key={reach} className="col" style={{ alignItems: 'center', gap: 10 }}>
          <LiquidMagnet reach={reach} pull={pull}><LiquidMark path={STAR} viewBox={[24, 24]} size={56} label={`Star that moves ${pull} pixels`} /></LiquidMagnet>
          <span className="soft" style={{ fontSize: 13 }}>{pull}px from {reach}px</span>
        </div>
      ))}
    </div>
  );
}
