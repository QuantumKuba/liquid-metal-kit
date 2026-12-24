# Checkbox

A drop of metal wells up and fills the box, and the mark is cut into it.

```tsx
import { useState } from 'react';
import { LiquidCheckbox } from 'liquid-metal-kit';

export default function Updates() {
  const [mail, setMail] = useState(true);
  const [phone, setPhone] = useState(false);
  const all = mail && phone;
  return (
    <div className="col">
      <LiquidCheckbox checked={all} indeterminate={!all && (mail || phone)} onChange={(on) => { setMail(on); setPhone(on); }}>All updates</LiquidCheckbox>
      <LiquidCheckbox checked={mail} onChange={setMail} style={{ marginLeft: 34 }}>By email</LiquidCheckbox>
      <LiquidCheckbox checked={phone} onChange={setPhone} style={{ marginLeft: 34 }}>By phone</LiquidCheckbox>
    </div>
  );
}
```

## When to use it

- Choosing any number from a list.
- Agreeing to something in a form that is sent later.

Not for:

- A setting that takes effect at once. Use a [Switch](https://quantumkuba.github.io/liquid-metal-kit/docs/switch.md).
- Choosing exactly one. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md) or a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidCheckbox } from 'liquid-metal-kit';

<LiquidCheckbox checked={on} onChange={setOn}>Email me updates</LiquidCheckbox>
```

## Motion

The metal rises from the middle of the box as a drop, sticks to the frame, and settles into its corners. Clearing the box drains it.

## Partly on

`indeterminate` shows a dash, for a box that stands for a group in which only some are on. Set it together with `checked={false}`.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `checked` (required) | `boolean` |  | Whether it is on. |
| `onChange` (required) | `(checked: boolean) => void` |  | Called with the new value. |
| `indeterminate` | `boolean` | `false` | Shows a dash, for a group that is partly on. |
| `children` | `ReactNode` |  | Visible label. Without it, give an `aria-label`. |
| `size` | `number` | `22` | Size of the part. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidCheckbox` also passes on every other attribute of a `<input>`.

## Accessibility

- A real checkbox lies under the metal, so forms, Space and screen readers treat it as one.
- The text beside it is part of its label and can be pressed too. Without text, give it an `aria-label`.
