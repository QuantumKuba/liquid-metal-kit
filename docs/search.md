# Search

A search field whose magnifying glass sheds a drop that becomes the caret.

```tsx
import { useEffect, useState } from 'react';
import { LiquidSearch } from 'liquid-metal-kit';

const METALS = ['Mercury', 'Gallium', 'Indium', 'Silver', 'Gold', 'Tin', 'Copper', 'Titanium'];

export default function Metals() {
  const [text, setText] = useState('');
  const [found, setFound] = useState(METALS);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setBusy(true);
    const wait = setTimeout(() => {
      setFound(METALS.filter((m) => m.toLowerCase().includes(text.trim().toLowerCase())));
      setBusy(false);
    }, 900);
    return () => clearTimeout(wait);
  }, [text]);

  return (
    <div className="col" style={{ width: '100%', maxWidth: 420 }}>
      <LiquidSearch label="Search metals" placeholder="Search metals" value={text} onChange={setText} searching={busy} />
      <p aria-live="polite">{found.join(', ') || 'Nothing by that name'}</p>
    </div>
  );
}
```

## When to use it

- Searching a list, a page or a whole app.
- Results that take a moment, with `searching`.

Not for:

- Filtering the options of one field. [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md) has a filter of its own.
- Any other text. Use an [Input](https://quantumkuba.github.io/liquid-metal-kit/docs/input.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidSearch } from 'liquid-metal-kit';

<LiquidSearch label="Search" placeholder="Search notes" value={text} onChange={setText}
  onSearch={(query) => find(query)} searching={busy} />
```

## Motion

When you step in, the glass lets go of a drop that lands in the text and stands up as the caret. Each letter makes the rim gather towards it. While `searching`, the handle curls in and orbits the lens, and when the results are in, a small wave runs along the frame.

Text written from right to left keeps the caret of the browser.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | The current value. |
| `onChange` (required) | `(value: string) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `onSearch` | `(value: string) => void` |  | Called on Enter. |
| `searching` | `boolean` | `false` | Turns the magnifying glass into a spinner until results are in. |
| `placeholder` | `string` |  | Shown while it is empty. |
| `height` | `number` | `52` | Height, CSS px. |
| `radius` | `number` | `12` | Corner radius, CSS px. |
| `hint` | `ReactNode` |  | Shown at the right while the field is empty, such as a shortcut hint. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidSearch` also passes on every other attribute of a `<form>`.

## Accessibility

- It is a `search` landmark with a search box inside, both named by `label`.
- Enter runs `onSearch`, and Escape clears the field.
- It is marked busy while it searches. Announce the results yourself, for example with `aria-live`.
