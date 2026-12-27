# Ferrofluid

A drop of metal that answers a magnet. It leans towards it and raises a crown of spikes at it.

```tsx
import { LiquidFerrofluid } from 'liquid-metal-kit';

export default function Fluid() {
  return <LiquidFerrofluid style={{ width: '100%', height: 320 }} />;
}
```

## When to use it

- A showpiece: the top of a landing page, an empty state, a 404.
- Showing a strength or a nearness as something you can see, with `magnet` and `strength`.

Not for:

- Behind text. The spikes reach well outside the drop.
- More than one or two on a screen.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidFerrofluid } from 'liquid-metal-kit';

<LiquidFerrofluid style={{ height: 280 }} />
```

## Motion

The pointer is the magnet. As it comes near, the drop leans towards it and spikes grow out of the side that faces it, longest where they point straight at it. Bring the magnet right over the drop and it bristles all the way round. No two spikes answer alike, so the crown shivers as it turns.

While no pointer is over it, a magnet of its own wanders round the drop, so it is never still. `flowing={false}` lets it rest.

It needs a height.

## A magnet you place

Give `magnet` as shares of the box, from its top left, and the pointer is ignored. Values outside 0..1 put the magnet outside the box.

```tsx
import { useState } from 'react';
import { LiquidFerrofluid, LiquidSlider } from 'liquid-metal-kit';

// A magnet placed by you: slide it in from the right, and choose how strong it is.
export default function Placed() {
  const [near, setNear] = useState(70), [strength, setStrength] = useState(100);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidFerrofluid material="graphite" spikes={11} strength={strength / 100} magnet={{ x: 1.02 - near * 0.0045, y: 0.5 }} style={{ width: '100%', height: 260 }} />
      <div className="row" style={{ width: 'min(520px, 100%)', gap: 24 }}>
        <LiquidSlider label="How near" value={near} onChange={setNear} style={{ flex: '1 1 200px' }} />
        <LiquidSlider label="Strength" value={strength} onChange={setStrength} style={{ flex: '1 1 200px' }} />
      </div>
    </div>
  );
}
```

## Kinds

```tsx
import { LiquidFerrofluid, liquidMetal } from 'liquid-metal-kit';

const VIOLET = liquidMetal({ accent: 'violet' });

// Few thick spikes or many fine ones, on a small drop or a large one.
export default function Kinds() {
  return (
    <div className="row" style={{ width: '100%', gap: 12 }}>
      <LiquidFerrofluid material="gold" spikes={5} size={0.3} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material="chromatic" spikes={11} size={0.42} style={{ flex: '1 1 180px', height: 220 }} />
      <LiquidFerrofluid material={VIOLET} spikes={7} size={0.36} style={{ flex: '1 1 180px', height: 220 }} />
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `number` | `0.36` | Width of the resting drop, as a share of the shorter side of its box, 0..1. |
| `spikes` | `number` | `9` | Spikes it can raise, 3..11. |
| `magnet` | `{ x: number; y: number }` |  | Where the magnet is, as shares of the box from its top left. Left out, the pointer is the magnet, and while there is none one wanders round the drop. |
| `strength` | `number` | `1` | How strongly it answers the magnet, 0..1. |
| `flowing` | `boolean` | `true` | Whether the metal flows or rests. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidFerrofluid` also passes on every other attribute of a `<div>`.

## Accessibility

- It is decoration and hidden from screen readers.
- With reduced motion it is a still drop until a magnet comes, and then shows the spikes without the shiver.
