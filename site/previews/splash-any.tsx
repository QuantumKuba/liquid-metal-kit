import { LiquidCard, LiquidSplash } from 'liquid-metal-kit';

// It wraps anything, and the drops start where the press lands. Try the corners.
export default function Anywhere() {
  return (
    <div className="row" style={{ gap: 24 }}>
      <LiquidSplash count={14} reach={110} drop={16} material="gold">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>Gold, and plenty</h3><p>Fourteen large drops.</p></LiquidCard>
      </LiquidSplash>
      <LiquidSplash count={5} reach={50} drop={7} material="chromatic">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>A few fine ones</h3><p>Five small drops.</p></LiquidCard>
      </LiquidSplash>
    </div>
  );
}
