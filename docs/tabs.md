# Tabs

Pick one of a few. The metal frame pulls itself across, and you can hold it and drag it there yourself.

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

The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets. On its way it lifts a little, and sets down when it arrives.

## Hold and drag

Press the frame and hold: it lifts, thickens and the label under it grows. Drag it along and it follows the finger, with its tail stretching behind. Let go and it settles on the nearest choice. Holding another choice for a moment brings the frame over to it first. A quick click still works as ever.

```tsx
import { useState } from 'react';
import { LiquidDigits, LiquidTabs } from 'liquid-metal-kit';

const RANGES = [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }] as const;
const DISTANCE = { day: 8.4, week: 52.1, month: 214, year: 2480 };

// Hold the frame and drag it along: the metal runs from one figure into the next.
export default function Distance() {
  const [range, setRange] = useState<keyof typeof DISTANCE>('week');
  return (
    <div className="col" style={{ alignItems: 'center', gap: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <LiquidDigits value={DISTANCE[range]} size={56} />
        <span className="soft">km this {range}</span>
      </div>
      <LiquidTabs label="Range" size="lg" options={RANGES} value={range} onChange={setRange} />
    </div>
  );
}
```

## Icons and sizes

An option may have an `icon`. `size` sets the height of the options; leave it out and your own CSS decides.

```tsx
import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const VIEWS = [
  { value: 'list', label: 'List', icon: icon('M3 4h10M3 8h10M3 12h10') },
  { value: 'board', label: 'Board', icon: icon('M3 3h4v10H3zM9 3h4v6H9z') },
  { value: 'chart', label: 'Chart', icon: icon('M3 13V8M8 13V3M13 13V6') },
] as const;

export default function Layout() {
  const [view, setView] = useState<'list' | 'board' | 'chart'>('board');
  return <LiquidTabs label="Layout" size="lg" options={VIEWS} value={view} onChange={setView} />;
}
```

## Stacked

`orientation="vertical"` stacks the choices, and the frame is dragged up and down. With `name` the value is submitted with a form.

```tsx
import { useState } from 'react';
import { LiquidTabs } from 'liquid-metal-kit';

const PLANS = [{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'studio', label: 'Studio' }, { value: 'company', label: 'Company' }] as const;

export default function Plan() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]['value']>('team');
  return <LiquidTabs label="Plan" orientation="vertical" name="plan" options={PLANS} value={plan} onChange={setPlan} style={{ width: 160 }} />;
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` (required) | `ReadonlyArray<{ value: T; label: ReactNode; icon?: ReactNode }>` |  | The choices. |
| `value` (required) | `T` |  | The current value. |
| `onChange` (required) | `(value: T) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Side by side, or stacked. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` |  | Height of an option. Left out, your own CSS decides. |
| `name` | `string` |  | Submits the value under this name. |
| `thickness` | `number` | `1.5` | Thickness of the metal, CSS px. |
| `radius` | `number` | `6` | Corner radius, CSS px. |
| `fill` | `readonly [number, number, number, number]` |  | Fill behind the selected label, RGBA 0..1. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidTabs` also passes on every other attribute of a `<div>`.

## Accessibility

- It is a `radiogroup`: one stop for Tab, and the arrow keys change the choice.
- Dragging is an extra for a pointer. Everything it does, a click or an arrow key does too.
- It chooses a value and does not show or hide anything. Render the matching content yourself.
