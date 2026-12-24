import { LiquidSlideToConfirm } from 'liquid-metal-kit';

const remove = () => new Promise((done) => setTimeout(done, 1500));

export default function Remove() {
  return (
    <LiquidSlideToConfirm onConfirm={remove} pendingLabel="Deleting" successLabel="Deleted" style={{ width: 320 }}>
      Slide to delete
    </LiquidSlideToConfirm>
  );
}
