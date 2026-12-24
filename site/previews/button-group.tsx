import { LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator } from 'liquid-metal-kit';

export default function Edit() {
  return (
    <LiquidButtonGroup label="Edit" size="lg">
      <LiquidButtonGroupItem>Copy</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Share</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Move</LiquidButtonGroupItem>
    </LiquidButtonGroup>
  );
}
