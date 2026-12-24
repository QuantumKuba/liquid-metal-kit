import { LiquidButton } from 'liquid-metal-kit';

const share = <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 10V2M5 5l3-3 3 3M3 9v4h10V9" /></svg>;

export default function Sizes() {
  return (
    <div className="row">
      <LiquidButton size="sm">Small</LiquidButton>
      <LiquidButton>Medium</LiquidButton>
      <LiquidButton size="lg" icon={share}>Share</LiquidButton>
      <LiquidButton size="lg" variant="outline" icon={share} aria-label="Share" />
      <LiquidButton size="xl" radius={32}>Extra large</LiquidButton>
    </div>
  );
}
