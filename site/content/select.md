---
title: Select
component: LiquidSelect
description: Choose one from a list that wells out of its field, with a filter for long lists.
also: dropdown, picker, combobox, options, listbox
---
::preview select

:::use
- One choice from more than five.
- Long lists, with `search`.
:::not
- Two to five choices that fit side by side. Use [Tabs](tabs).
- Actions rather than values. Use a [Menu](menu).
- Choosing several at once. Use [Checkboxes](checkbox).
:::end

::install
::usage LiquidSelect

## Motion

The list grows out of the field as one drop, never narrower than the field itself. Metal follows the highlighted option.

::props LiquidSelect

## Accessibility

- It is a `combobox` with a `listbox`, named by `label`.
- Arrow keys, Home and End move, Enter picks, Escape closes.
- Without a filter, typing jumps to an option by its first letters.
- With `name`, the value goes along when its form is submitted.
