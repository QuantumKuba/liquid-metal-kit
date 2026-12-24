---
title: Toast
component: LiquidToaster
description: A message that drips in from the edge while the whole page bends under it.
also: notification, snackbar, alert, message, sonner
---
::preview toast

:::use
- Saying that something finished, with a way to undo it.
- News that arrives while you are doing something else.
:::not
- Errors in a field. [Input](input) shows them where they are.
- Anything that needs an answer. Use a [Dialog](dialog).
:::end

::install
::usage LiquidToaster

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

::props LiquidToaster

## Accessibility

- Each toast is announced politely, or at once when it is `urgent`.
- The time stops while the pointer or focus is on them.
- A toast that leaves by itself can be missed. Do not make it the only place where something can be done.
