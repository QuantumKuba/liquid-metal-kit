# Progress ring

Circular progress. A bead leads the arc, then the ring closes and settles.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidProgress } from 'liquid-metal-kit';

export default function Upload() {
  const [done, setDone] = useState<number | null>(0.35);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidProgress label="Upload" value={done} size={120} thickness={9}>
        <b>{done === null ? '' : `${Math.round(done * 100)}%`}</b>
      </LiquidProgress>
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done === null || done >= 1 ? 0.1 : Math.min(1, done + 0.3))}>Add 30%</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(null)}>Unknown total</LiquidButton>
      </div>
    </div>
  );
}
```

## When to use it

- Progress you can count, with the figure in the middle.
- Waiting for a total you do not know yet, with `value={null}`.

Not for:

- Narrow places. Use a [Progress bar](https://quantumkuba.github.io/liquid-metal-kit/docs/bar.md).
- Work that shows on the button itself. A [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md) does that when you return a promise.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidProgress } from 'liquid-metal-kit';

<LiquidProgress label="Upload" value={done / total} size={96} thickness={8}>
  <b>{Math.round((done / total) * 100)}%</b>
</LiquidProgress>
```

## Motion

The arc springs to its new value with a bead of metal at its head, which swells when it hurries. While the total is unknown, the arc goes round. At 1 the ring closes, the bead melts in and the metal rests.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `number \| null` |  | 0..1, or null while the total is unknown. |
| `label` (required) | `string` |  | Accessible name. |
| `size` | `number` | `64` | Size of the part. |
| `thickness` | `number` | `5` | Thickness of the metal, CSS px. |
| `track` | `string` | `'rgba(128,132,140,.22)'` | Colour of the unfilled track. |
| `children` | `ReactNode` |  | What it holds. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidProgress` also passes on every other attribute of a `<div>`.

## Accessibility

- It is a `progressbar` named by `label`, with the value as a percentage. With `null` no value is given.
- What you put in the middle is read as ordinary text.
