# Carousel

Slides you drag, flick or step through, with a marker that stretches from dot to dot.

```tsx
import { LiquidCard, LiquidCarousel } from 'liquid-metal-kit';

const NOTES = ['Mercury is liquid at room temperature.', 'Gallium melts in your hand.', 'Gold can be beaten until light shines through.', 'Silver reflects light better than any other metal.'];

export default function Notes() {
  return (
    <LiquidCarousel label="Notes on metal" interval={3500} style={{ width: '100%' }}>
      {NOTES.map((note) => <LiquidCard key={note} style={{ height: 130, fontSize: 18 }}>{note}</LiquidCard>)}
    </LiquidCarousel>
  );
}
```

## When to use it

- A handful of equals to browse, such as quotes or pictures.

Not for:

- Anything that must be seen. Most people look at the first slide only.
- Comparing things side by side. Use a grid of [Cards](https://quantumkuba.github.io/liquid-metal-kit/docs/card.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidCarousel, LiquidCard } from 'liquid-metal-kit';

<LiquidCarousel label="Quotes" slideSize="min(78%, 380px)" interval={4000}>
  {quotes.map((quote) => <LiquidCard key={quote}>{quote}</LiquidCard>)}
</LiquidCarousel>
```

## Motion

Slides shrink and fade a little as they leave the middle. The marker under them is a drop that follows the drag exactly, with a tail that catches up.

## Playing by itself

With `interval` it gets a play button. It never starts by itself, and it stops as soon as someone takes over.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Accessible name. |
| `children` (required) | `ReactNode[]` |  | What it holds. |
| `slideSize` | `string` | `'min(72%, 320px)'` | Width of a slide, any CSS length. |
| `interval` | `number` |  | ms between slides. Adds a play button. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidCarousel` also passes on every other attribute of its element.

`children` has to be a list, one entry for each slide.

## Accessibility

- It is announced as a carousel, and each slide as its number of the total.
- Arrow keys step through it, and so do the buttons and the dots.
