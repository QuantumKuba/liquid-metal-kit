# Select

Choose one from a list that wells out of its field, with a filter for long lists.

```tsx
import { useState } from 'react';
import { LiquidSelect } from 'liquid-metal-kit';

const LANGUAGES = [
  { value: 'en', label: 'English' }, { value: 'pl', label: 'Polish' }, { value: 'de', label: 'German' },
  { value: 'es', label: 'Spanish' }, { value: 'ja', label: 'Japanese' }, { value: 'uk', label: 'Ukrainian' },
];

export default function Language() {
  const [language, setLanguage] = useState<string | null>(null);
  return (
    <LiquidSelect label="Language" placeholder="Choose a language" search="Search languages"
      options={LANGUAGES} value={language} onChange={setLanguage} style={{ width: 280 }} />
  );
}
```

## When to use it

- One choice from more than five.
- Long lists, with `search`.

Not for:

- Two to five choices that fit side by side. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).
- Actions rather than values. Use a [Menu](https://quantumkuba.github.io/liquid-metal-kit/docs/menu.md).
- Choosing several at once. Use [Checkboxes](https://quantumkuba.github.io/liquid-metal-kit/docs/checkbox.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidSelect } from 'liquid-metal-kit';

<LiquidSelect label="Language" value={language} onChange={setLanguage} search="Search languages"
  options={[{ value: 'en', label: 'English' }, { value: 'pl', label: 'Polish' }]} />
```

## Motion

The list grows out of the field as one drop, never narrower than the field itself. Metal follows the highlighted option.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `options` (required) | `ReadonlyArray<{ value: T; label: string; disabled?: boolean }>` |  | The choices. |
| `value` (required) | `T \| null` |  | The current value. |
| `onChange` (required) | `(value: T) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `hideLabel` | `boolean` |  | Keeps the label for screen readers only. |
| `placeholder` | `string` | `'Choose'` | Shown while it is empty. |
| `search` | `string` |  | Placeholder of a filter field over the options, for long lists. |
| `empty` | `string` | `'No results'` | Shown when the filter finds nothing. |
| `name` | `string` |  | Submits the value in a form under this name. |
| `disabled` | `boolean` |  | Turns it off. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |
| `className` | `string` |  | Class of the outer element. |
| `style` | `CSSProperties` |  | Style of the outer element. |

## Accessibility

- It is a `combobox` with a `listbox`, named by `label`.
- Arrow keys, Home and End move, Enter picks, Escape closes.
- Without a filter, typing jumps to an option by its first letters.
- With `name`, the value goes along when its form is submitted.
