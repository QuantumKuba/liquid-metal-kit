# Input

A text field. While it holds text, a drop pinches off its end, and pressing the drop clears it.

```tsx
import { useState } from 'react';
import { LiquidInput } from 'liquid-metal-kit';

export default function Username() {
  const [name, setName] = useState('quicksilver');
  return <LiquidInput label="Username" start="@" value={name} onChange={setName} style={{ width: 300 }} />;
}
```

## When to use it

- Names, addresses, passwords and other short text.
- Fields that can be wrong and should say why.

Not for:

- Searching. Use [Search](https://quantumkuba.github.io/liquid-metal-kit/docs/search.md).
- Picking from known answers. Use a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).
- Long text. The kit has no text area.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidInput } from 'liquid-metal-kit';

<LiquidInput label="Username" start="@" value={text} onChange={setText} error={text ? undefined : 'Enter a name'} />
```

## Motion

The rim thickens while you are in the field. The first letter makes a drop bud off the right end, and clearing the field lets the metal swallow it again.

## Errors

Set `error` and the field shakes once and shows the message under it. Set it back to `undefined` when the text changes.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidInput } from 'liquid-metal-kit';

export default function Checked() {
  const [name, setName] = useState('a b');
  const [error, setError] = useState<string>();
  return (
    <form className="col" onSubmit={(e) => {
      e.preventDefault();
      setError(/^\w{3,}$/.test(name) ? undefined : 'Use at least 3 letters or numbers.');
    }}>
      <LiquidInput label="Username" value={name} error={error} onChange={(v) => { setName(v); setError(undefined); }} style={{ width: 300 }} />
      <LiquidButton type="submit">Check</LiquidButton>
    </form>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | The current value. |
| `onChange` (required) | `(value: string) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `hideLabel` | `boolean` |  | Keeps the label for screen readers only. |
| `error` | `string` |  | Message under the field. Setting it shakes the field once. |
| `start` | `ReactNode` |  | Inside the field, before and after the text. |
| `end` | `ReactNode` |  | Inside the field, after the text. |
| `clearable` | `boolean` | `true` | Offers a drop that clears the field. |
| `clearLabel` | `string` | `'Clear'` | Accessible name of that drop. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'lg'` | Size of the part. |
| `radius` | `number` | `10` | Corner radius, CSS px. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidInput` also passes on every other attribute of a `<input>`.

## Accessibility

- The label is a real `label`. With `hideLabel` it stays there for screen readers.
- An error marks the field as invalid, is tied to it, and is read out as soon as it appears.
- The drop that clears is a button, and focus returns to the field after it.
