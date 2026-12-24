# Progress bar

Linear progress. A jump throws a droplet ahead, and the bar catches up with it.

```tsx
import { useState } from 'react';
import { LiquidBar, LiquidButton } from 'liquid-metal-kit';

export default function Download() {
  const [done, setDone] = useState(0.3);
  return (
    <div className="col" style={{ width: 'min(400px, 100%)' }}>
      <LiquidBar label="Download" value={done} height={12} />
      <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0.05 : Math.min(1, done + 0.32))} style={{ alignSelf: 'center' }}>Jump ahead</LiquidButton>
    </div>
  );
}
```

## When to use it

- Downloads, uploads and steps, across the width of what they belong to.

Not for:

- An unknown total. Use a [Progress ring](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md) with `value={null}`.
- A value people can change. Use a [Slider](https://quantumkuba.github.io/liquid-metal-kit/docs/slider.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidBar } from 'liquid-metal-kit';

<LiquidBar label="Upload" value={done / total} />
```

## Motion

Small steps move the end smoothly. A big step throws a droplet to the new place, joined to the bar by a thread, and the bar runs after it and swallows it.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | 0..1 |
| `label` (required) | `string` |  | Accessible name. |
| `height` | `number` | `8` | Height, CSS px. |
| `track` | `string` | `'rgba(128,132,140,.22)'` | Colour of the unfilled track. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidBar` also passes on every other attribute of a `<div>`.

## Accessibility

- It is a `progressbar` named by `label`, with the value as a percentage.
