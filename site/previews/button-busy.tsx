import { LiquidButton } from 'liquid-metal-kit';

const save = () => new Promise((done) => setTimeout(done, 2400));

export default function Busy() {
  return <LiquidButton size="lg" onClick={save}>Save changes</LiquidButton>;
}
