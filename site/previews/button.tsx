import { LiquidButton } from 'liquid-metal-kit';

export default function Buttons() {
  return (
    <div className="row">
      <LiquidButton size="lg">Save changes</LiquidButton>
      <LiquidButton size="lg" variant="outline">Cancel</LiquidButton>
    </div>
  );
}
