---
title: Progress ring
component: LiquidProgress
description: Circular progress. A bead leads the arc, then the ring closes and settles.
also: loader, loading, spinner, circular
---
::preview progress

:::use
- Progress you can count, with the figure in the middle.
- Waiting for a total you do not know yet, with `value={null}`.
:::not
- Narrow places. Use a [Progress bar](bar).
- Work that shows on the button itself. A [Button](button) does that when you return a promise.
:::end

::install
::usage LiquidProgress

## Motion

The arc springs to its new value with a bead of metal at its head, which swells when it hurries. While the total is unknown, the arc goes round. At 1 the ring closes, the bead melts in and the metal rests.

::props LiquidProgress

## Accessibility

- It is a `progressbar` named by `label`, with the value as a percentage. With `null` no value is given.
- What you put in the middle is read as ordinary text.
