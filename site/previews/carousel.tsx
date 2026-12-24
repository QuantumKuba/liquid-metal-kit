import { LiquidCard, LiquidCarousel } from 'liquid-metal-kit';

const NOTES = ['Mercury is liquid at room temperature.', 'Gallium melts in your hand.', 'Gold can be beaten until light shines through.', 'Silver reflects light better than any other metal.'];

export default function Notes() {
  return (
    <LiquidCarousel label="Notes on metal" interval={3500} style={{ width: '100%' }}>
      {NOTES.map((note) => <LiquidCard key={note} style={{ height: 130, fontSize: 18 }}>{note}</LiquidCard>)}
    </LiquidCarousel>
  );
}
