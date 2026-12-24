# Toast

A message that drips in from the edge while the whole page bends under it.

```tsx
import { LiquidButton, liquidToast } from 'liquid-metal-kit';

// <LiquidToaster /> stands once near the root of the app.
export default function Notify() {
  return (
    <LiquidButton size="lg" onClick={() => {
      liquidToast('Export ready', { description: '24 pages, 3 MB', action: { label: 'Open', onClick: () => {} } });
    }}>
      Export
    </LiquidButton>
  );
}
```

## When to use it

- Saying that something finished, with a way to undo it.
- News that arrives while you are doing something else.

Not for:

- Errors in a field. [Input](https://quantumkuba.github.io/liquid-metal-kit/docs/input.md) shows them where they are.
- Anything that needs an answer. Use a [Dialog](https://quantumkuba.github.io/liquid-metal-kit/docs/dialog.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidToaster } from 'liquid-metal-kit';

<LiquidToaster side="top" align="end" />
```

Then call `liquidToast()` from anywhere, also outside React.

```tsx
import { liquidToast } from 'liquid-metal-kit';

const id = liquidToast('Project deleted', { description: '14 files', action: { label: 'Undo', onClick: undo } });
liquidToast.dismiss(id);
```

## Motion

The page leans in towards the corner. A drop swells out of the edge and lets go, and a crest of metal runs across the page, bending and blurring what it passes. Later toasts pile up behind the first. Press the pile to spread it, or swipe one away.

Set `ripple={false}` to keep the page still, which suits places where toasts are frequent.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `description` | | A second line. |
| `icon` | | An icon before the text. |
| `action` | | A button, as `{ label, onClick }`. |
| `duration` | `5000` | Milliseconds until it leaves. 0 keeps it. |
| `urgent` | `false` | Interrupts a screen reader. |

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `toast` | `LiquidToastApi` |  | A queue of its own, made with `createLiquidToast()`. |
| `side` | `'top' \| 'bottom'` | `'top'` | Which side it opens on, or comes from. |
| `align` | `'start' \| 'center' \| 'end'` | `'end'` | How it lines up with that side. |
| `offset` | `number` | `16` | Distance from the edges of the screen, CSS px. |
| `ripple` | `boolean` | `true` | The page leans in as a toast arrives, then metal ripples out across it, bending and blurring everything. |
| `label` | `string` | `'Notifications'` | Accessible name of the list. |
| `labels` | `{ less?: string; clear?: string; close?: string }` |  | Wording of the toaster’s own buttons. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

## Accessibility

- Each toast is announced politely, or at once when it is `urgent`.
- The time stops while the pointer or focus is on them.
- A toast that leaves by itself can be missed. Do not make it the only place where something can be done.
