# Tab bar

The main sections of an app in a floating bar, with a slug of metal under the current one.

```tsx
import { useState } from 'react';
import { LiquidTabBar } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d={d} /></svg>;
const SECTIONS = [
  { value: 'home', label: 'Home', icon: icon('M3 8l6-5 6 5v7H3z') },
  { value: 'library', label: 'Library', icon: icon('M3 3h4v12H3zM11 3h4v12h-4z') },
  { value: 'alerts', label: 'Alerts', icon: icon('M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3') },
  { value: 'you', label: 'You', icon: icon('M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z') },
];

export default function Sections() {
  const [section, setSection] = useState('home');
  return <LiquidTabBar label="Main" items={SECTIONS} value={section} onChange={setSection} style={{ width: 'min(340px, 100%)' }} />;
}
```

## When to use it

- Three to five main sections, above all on a phone.

Not for:

- Views within one page. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).
- Actions. Use a [Button group](https://quantumkuba.github.io/liquid-metal-kit/docs/button-group.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidTabBar } from 'liquid-metal-kit';

<LiquidTabBar label="Main" value={view} onChange={setView}
  items={[{ value: 'all', label: 'Home', icon: <HomeIcon /> }, { value: 'mine', label: 'Library' }]} />
```

## Motion

The slug pulls itself across to the new section, thinning to a neck in the middle on the way.

Press the slug and hold: it lifts. Drag it along the bar and let go, and it settles on the nearest section. Holding another section for a moment brings the slug over to it first. A quick click still works as ever.

## With a router

Give the items an `href` and they become links. Keep `value` in step with the current address.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` (required) | `ReadonlyArray<{ value: T; label: string; icon?: ReactNode; href?: string }>` |  | The entries. |
| `value` (required) | `T` |  | The current value. |
| `onChange` (required) | `(value: T) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidTabBar` also passes on every other attribute of its element.

## Accessibility

- It is a `nav` named by `label`, and the current item is marked as the current page.
- Each item is an ordinary button, or a link when it has an `href`.
