# Ring

A metal rim round anything, which flows while something is happening and rests when it is done.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidRing } from 'liquid-metal-kit';

export default function Reading() {
  const [busy, setBusy] = useState(true);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidRing flowing={busy} thickness={2} radius={12} style={{ padding: '18px 24px' }}>
        {busy ? 'Reading the file' : 'The file is ready'}
      </LiquidRing>
      <LiquidButton variant="outline" size="sm" onClick={() => setBusy(!busy)}>{busy ? 'Finish' : 'Start again'}</LiquidButton>
    </div>
  );
}
```

## When to use it

- Showing that something is working, round the thing itself.
- Framing a picture, an avatar or a player.

Not for:

- Progress you can measure. Use a [Progress ring](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md).
- A pane with a background. Use a [Card](https://quantumkuba.github.io/liquid-metal-kit/docs/card.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidRing } from 'liquid-metal-kit';

<LiquidRing flowing={busy} radius={12} thickness={2} style={{ padding: 20 }}>Reading the file</LiquidRing>
```

## Motion

With `flowing` the metal streams round the rim. Set it to `false` and it slows to rest over about a second, after which it costs nothing. The rim dents towards the pointer unless `interactive` is off.

For a circle, give `radius` a large number.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | What it holds. |
| `flowing` | `boolean` | `true` | true flows; false slows to rest over about a second, then uses no frames. |
| `thickness` | `number` | `1.5` | Thickness of the metal, CSS px. |
| `radius` | `number` | `8` | Corner radius, CSS px. Use a large number for a pill or circle. |
| `interactive` | `boolean` | `true` | The rim yields to the pointer and springs back. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidRing` also passes on every other attribute of a `<div>`.

## Accessibility

- The rim is decoration. If it means that something is busy, say so in words as well.
