# Dialog

A pane that wells up from what was pressed, over a dimmed page.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidDialog, LiquidInput } from 'liquid-metal-kit';

export default function Rename() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Spring launch');
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Rename project</LiquidButton>
      <LiquidDialog open={open} onClose={() => setOpen(false)} title="Rename project">
        {(close) => (
          <div className="col">
            <LiquidInput label="Name" value={name} onChange={setName} />
            <LiquidButton onClick={close}>Save name</LiquidButton>
          </div>
        )}
      </LiquidDialog>
    </>
  );
}
```

## When to use it

- A short task that needs full attention, such as a new name.
- A question that must be answered, with `alert`.

Not for:

- Good news. Use a [Toast](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md).
- A quick extra beside a button. Use a [Popover](https://quantumkuba.github.io/liquid-metal-kit/docs/popover.md).
- Long forms. Give them a page.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidDialog, LiquidButton } from 'liquid-metal-kit';

<LiquidDialog open={open} onClose={() => setOpen(false)} title="Delete this topic?" alert>
  {(close) => <LiquidButton onClick={close}>Keep it</LiquidButton>}
</LiquidDialog>
```

## Motion

It grows from the edge nearest to what you pressed, as a drop that spreads into the pane. Closing it draws the metal back the same way.

## When it must be answered

With `alert`, pressing outside does nothing. Name what will happen in the title, and let the buttons say what they do.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidDialog } from 'liquid-metal-kit';

export default function Delete() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <LiquidButton size="lg" variant="outline" onClick={() => setOpen(true)}>Delete project</LiquidButton>
      <LiquidDialog alert open={open} onClose={() => setOpen(false)} title="Delete this project?">
        {(close) => (
          <>
            <p>Its 14 files go with it.</p>
            <div className="row" style={{ marginTop: 20 }}>
              <LiquidButton variant="outline" onClick={close}>Keep it</LiquidButton>
              <LiquidButton onClick={close}>Delete project</LiquidButton>
            </div>
          </>
        )}
      </LiquidDialog>
    </>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` (required) | `boolean` |  | Whether it is open. |
| `onClose` (required) | `() => void` |  | Called when it asks to close. |
| `title` (required) | `ReactNode` |  | The heading. |
| `children` (required) | `ReactNode \| ((close: () => void) => ReactNode)` |  | What it holds. |
| `alert` | `boolean` |  | Must be answered: pressing outside does nothing, and it is announced as an alert. |
| `dim` | `number` |  | How dark the page behind goes, 0..1. |
| `width` | `number` |  | Width, CSS px. |
| `radius` | `number` |  | Corner radius, CSS px. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

## Accessibility

- It is the browser's own modal `dialog`, so the page behind it is out of reach.
- The title names it, and `alert` makes it an `alertdialog`.
- Escape closes it, also with `alert`. Focus goes back to what opened it.
