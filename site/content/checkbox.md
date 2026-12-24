---
title: Checkbox
component: LiquidCheckbox
description: A drop of metal wells up and fills the box, and the mark is cut into it.
also: tick, check, tri-state, indeterminate
---
::preview checkbox

:::use
- Choosing any number from a list.
- Agreeing to something in a form that is sent later.
:::not
- A setting that takes effect at once. Use a [Switch](switch).
- Choosing exactly one. Use [Tabs](tabs) or a [Select](select).
:::end

::install
::usage LiquidCheckbox

## Motion

The metal rises from the middle of the box as a drop, sticks to the frame, and settles into its corners. Clearing the box drains it.

## Partly on

`indeterminate` shows a dash, for a box that stands for a group in which only some are on. Set it together with `checked={false}`.

::props LiquidCheckbox

## Accessibility

- A real checkbox lies under the metal, so forms, Space and screen readers treat it as one.
- The text beside it is part of its label and can be pressed too. Without text, give it an `aria-label`.
