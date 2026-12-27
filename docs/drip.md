# Drip

Wet metal around anything. Drops swell along its lower edge, let go and fall.

```tsx
import { LiquidDrip } from 'liquid-metal-kit';

export default function Furnace() {
  return (
    <LiquidDrip style={{ width: 'min(320px, 100%)', padding: 24, marginBottom: 56 }}>
      <h3>Fresh from the furnace</h3>
      <p>The rim is still wet. Drops gather along the lower edge and let go one by one.</p>
    </LiquidDrip>
  );
}
```

## When to use it

- One thing on the page that should look freshly poured: a hero card, a price, a badge.
- Under a button or a logo that is metal already, with `thickness={0}`.

Not for:

- Every card in a list. One dripping thing is a detail; ten are a leak.
- Above text people need to read. The drops fall over whatever is under the element.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidDrip, LiquidButton } from 'liquid-metal-kit';

<LiquidDrip style={{ padding: 24 }}>Fresh from the furnace</LiquidDrip>
<LiquidDrip thickness={0}><LiquidButton>Pour</LiquidButton></LiquidDrip>
```

## Motion

A drop starts as a swelling of the lower edge. It grows for about a second, hangs, then its neck gives way and it falls, drawn out by its own speed, and is gone after `fall` pixels. Drops form at uneven moments and in uneven sizes, so the edge never looks mechanical.

Leave room under it: the drops fall outside its box and take up no space of their own.

## Under something that is metal already

With `thickness={0}` it draws no rim. The drops come out from under whatever it holds. Set `rate` to 0 and the last ones fall, then it rests.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidDrip } from 'liquid-metal-kit';

// No rim of its own: the drops come out from under a button that is metal already.
export default function Pour() {
  const [pouring, setPouring] = useState(true);
  return (
    <LiquidDrip thickness={0} rate={pouring ? 1.6 : 0} drop={11} fall={72} radius={24} style={{ marginBottom: 64 }}>
      <LiquidButton size="lg" radius={24} onClick={() => setPouring(!pouring)}>{pouring ? 'Stop the pour' : 'Pour again'}</LiquidButton>
    </LiquidDrip>
  );
}
```

## Metals and weights

`drop` is how wide a drop is, `rate` how many let go each second, and `thickness` the rim they hang from.

```tsx
import { LiquidDrip, liquidMetal } from 'liquid-metal-kit';

const ROSE = liquidMetal({ accent: 'rose' });

// Each takes a metal of its own. A heavy rim drips slow and fat, a hairline quick and fine.
export default function Three() {
  return (
    <div className="row" style={{ gap: 28, alignItems: 'flex-start', marginBottom: 60 }}>
      <LiquidDrip material="gold" thickness={3} drop={13} rate={0.5} radius={36} style={{ width: 72, height: 72 }} />
      <LiquidDrip material="chromatic" rate={1.2} style={{ padding: '10px 18px' }}>Chromatic</LiquidDrip>
      <LiquidDrip material={ROSE} thickness={1} drop={6} rate={2} fall={40} radius={8} style={{ padding: '10px 18px' }}>Rose, a hairline</LiquidDrip>
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | What it holds. |
| `rate` | `number` | `0.7` | Drops that let go each second, roughly. 0 lets none form. |
| `fall` | `number` | `72` | How far a drop falls before it is gone, CSS px. |
| `drop` | `number` | `12` | Width of a drop, CSS px. |
| `thickness` | `number` | `1.5` | Thickness of the rim the drops hang from. With 0 there is no rim, and the drops come out from under what it holds. |
| `radius` | `number` | `12` | Corner radius, CSS px. |
| `active` | `boolean` | `true` | false lets the last drops fall, then rests. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidDrip` also passes on every other attribute of a `<div>`.

## Accessibility

- The drops are decoration and hidden from screen readers.
- With reduced motion no drops form, and the rim holds still.
