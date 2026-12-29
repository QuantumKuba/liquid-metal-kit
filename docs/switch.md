# Switch

On or off, at once. The knob is a drop that stretches as it crosses.

```tsx
import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Autosave() {
  const [on, setOn] = useState(true);
  return (
    <div className="row">
      <span aria-hidden="true">Autosave</span>
      <LiquidSwitch label="Autosave" checked={on} onChange={setOn} size={36} />
    </div>
  );
}
```

## When to use it

- Settings that take effect the moment you change them.

Not for:

- Answers in a form that is sent later. Use a [Checkbox](https://quantumkuba.github.io/liquid-metal-kit/docs/checkbox.md).
- A choice between two named things. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidSwitch } from 'liquid-metal-kit';

<LiquidSwitch label="Autosave" checked={on} onChange={setOn} />
```

## Motion

The front of the drop reaches the other side first and pulls the rest after it. When it is on, the metal flows. When it is off, it rests.

## A loose bead

With `variant="bead"` the knob is loose metal in a metal rim. Its front runs ahead and the rest pours after it through a neck. A last bead is left behind and catches up. The metal splashes against the far end and wobbles until it rests, and the rim swells where it passes.

```tsx
import { useState } from 'react';
import { LiquidSwitch } from 'liquid-metal-kit';

export default function Loose() {
  const [wifi, setWifi] = useState(true), [quiet, setQuiet] = useState(false);
  return (
    <div className="row" style={{ gap: 36 }}>
      <LiquidSwitch variant="bead" label="Wi-Fi" checked={wifi} onChange={setWifi} size={48} />
      <LiquidSwitch variant="bead" label="Do not disturb" checked={quiet} onChange={setQuiet} size={36} material="gold" />
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `checked` (required) | `boolean` |  | Whether it is on. |
| `onChange` (required) | `(checked: boolean) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `variant` | `'drop' \| 'bead'` | `'drop'` | `drop` is a knob that stretches as it crosses. `bead` is loose metal in a metal rim: it pours across, splashes against the far end and wobbles to rest. |
| `size` | `number` | `26` | Height in CSS px; width follows. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidSwitch` also passes on every other attribute of a `<button>`.

## Accessibility

- It is a button with the role `switch`, and says whether it is on.
- `label` is its name but is not shown, so put visible text beside it.
