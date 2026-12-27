import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

export default function Near() {
  return (
    <div className="row" style={{ gap: 40 }}>
      <LiquidMagnet><LiquidButton size="lg">Come closer</LiquidButton></LiquidMagnet>
      <LiquidMagnet pole="push"><LiquidButton size="lg" variant="outline">Keep away</LiquidButton></LiquidMagnet>
    </div>
  );
}
