# Slider

The thumb is the bulging end of the metal in the track. Move fast and it tears off for a moment.

```tsx
import { useState } from 'react';
import { LiquidSlider } from 'liquid-metal-kit';

export default function Volume() {
  const [volume, setVolume] = useState(40);
  return <LiquidSlider label="Volume" value={volume} onChange={setVolume} style={{ width: 300 }} />;
}
```

## When to use it

- A number where the feel matters more than the exact figure, such as volume or strength.

Not for:

- Exact numbers. Use an [Input](https://quantumkuba.github.io/liquid-metal-kit/docs/input.md).
- Confirming something. Use [Slide to confirm](https://quantumkuba.github.io/liquid-metal-kit/docs/slide-to-confirm.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidSlider } from 'liquid-metal-kit';

<LiquidSlider label="Volume" value={amount} onChange={setAmount} min={0} max={100} step={1} />
```

## Motion

The thumb goes where you put it at once, and the metal behind it follows more slowly. Jump far enough and a drop is left on the way, until the rest catches up. The number above rolls to its new value.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The current value. |
| `onChange` (required) | `(value: number) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `min` | `number` | `0` | Lowest value. |
| `max` | `number` | `100` | Highest value. |
| `step` | `number` | `1` | Distance between two values. |
| `showValue` | `boolean` | `true` | Show the label and the rolling value above the track. |
| `format` | `Intl.NumberFormatOptions` |  | How the number is written, as options of `Intl.NumberFormat`. |
| `name` | `string` |  | Submits the value in a form under this name. |
| `disabled` | `boolean` |  | Turns it off. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |
| `className` | `string` |  | Class of the outer element. |
| `style` | `CSSProperties` |  | Style of the outer element. |

## Accessibility

- A real range input lies under the metal, so arrow keys, Page Up, Page Down, Home and End work.
- `label` is its name, also with `showValue={false}`.
