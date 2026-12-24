import { LiquidBadge } from 'liquid-metal-kit';

export default function Badges() {
  return (
    <div className="row">
      <LiquidBadge>New</LiquidBadge>
      <LiquidBadge variant="solid">Verified</LiquidBadge>
      <LiquidBadge run>Version 2 is out, with six new waves</LiquidBadge>
    </div>
  );
}
