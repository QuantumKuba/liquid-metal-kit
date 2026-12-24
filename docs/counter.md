# Counter

A number whose digits roll to their new value.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidCounter } from 'liquid-metal-kit';

export default function Total() {
  const [total, setTotal] = useState(1284.5);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidCounter value={total} format={{ style: 'currency', currency: 'EUR' }} style={{ fontSize: 44, fontWeight: 600 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setTotal(total + 137.25)}>Add one more</LiquidButton>
    </div>
  );
}
```

## When to use it

- Totals, prices and scores that change while you watch.

Not for:

- Numbers that never change. Write them as text.
- Values that change many times a second. The digits never come to rest.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidCounter } from 'liquid-metal-kit';

<LiquidCounter value={amount} format={{ style: 'currency', currency: 'EUR' }} />
```

## Motion

Each digit is a small wheel. The ones stay in their place when the number grows longer, so only what changed moves. It has no metal of its own and takes the colour and size of the text around it.

## Writing numbers

`format` takes the options of `Intl.NumberFormat`, so currencies, percentages and units work. `locales` decides on commas and points.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The current value. |
| `format` | `Intl.NumberFormatOptions` |  | How the number is written, as options of `Intl.NumberFormat`. |
| `locales` | `Intl.LocalesArgument` | `'en-US'` | Language the number is written in. |

`LiquidCounter` also passes on every other attribute of a `<span>`.

## Accessibility

- A screen reader gets the whole number, not the digits.
- It is not announced when it changes. Wrap it in `aria-live="polite"` if it should be.
