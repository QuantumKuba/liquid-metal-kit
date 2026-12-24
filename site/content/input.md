---
title: Input
component: LiquidInput
description: A text field. While it holds text, a drop pinches off its end, and pressing the drop clears it.
also: text field, textbox, textarea, form
---
::preview input

:::use
- Names, addresses, passwords and other short text.
- Fields that can be wrong and should say why.
:::not
- Searching. Use [Search](search).
- Picking from known answers. Use a [Select](select).
- Long text. The kit has no text area.
:::end

::install
::usage LiquidInput

## Motion

The rim thickens while you are in the field. The first letter makes a drop bud off the right end, and clearing the field lets the metal swallow it again.

## Errors

Set `error` and the field shakes once and shows the message under it. Set it back to `undefined` when the text changes.

::preview input-error

::props LiquidInput

## Accessibility

- The label is a real `label`. With `hideLabel` it stays there for screen readers.
- An error marks the field as invalid, is tied to it, and is read out as soon as it appears.
- The drop that clears is a button, and focus returns to the field after it.
