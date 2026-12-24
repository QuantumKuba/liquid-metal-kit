# Tabs

Pick one of a few. The metal frame stretches, necks and pulls itself across.

```tsx
import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const VIEWS = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }] as const;

export default function Calendar() {
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  return <LiquidTabs label="Calendar view" options={VIEWS} value={view} onChange={setView} />;
}
```

## When to use it

- Two to five choices that should all be in view.
- Switching how the same thing is shown, such as day, week and month.

Not for:

- The main sections of an app. Use a [Tab bar](https://quantumkuba.github.io/liquid-metal-kit/docs/tab-bar.md).
- More than five, or long names. Use a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidTabs } from 'liquid-metal-kit';

<LiquidTabs label="View" value={view} onChange={setView}
  options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} />
```

## Motion

The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` (required) | `ReadonlyArray<{ value: T; label: ReactNode }>` |  | The choices. |
| `value` (required) | `T` |  | The current value. |
| `onChange` (required) | `(value: T) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `thickness` | `number` | `1.5` | Thickness of the metal, CSS px. |
| `radius` | `number` | `6` | Corner radius, CSS px. |
| `fill` | `readonly [number, number, number, number]` | `[1, 1, 1, 0.07]` | Fill behind the selected label, RGBA 0..1. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidTabs` also passes on every other attribute of a `<div>`.

## Accessibility

- It is a `radiogroup`: one stop for Tab, and the arrow keys change the choice.
- It chooses a value and does not show or hide anything. Render the matching content yourself.
