---
title: Button group
component: LiquidButtonGroup
description: A few related actions in one body of metal that swells under the pointer.
also: segmented, toolbar, split button
---
::preview button-group

:::use
- Two to five actions on the same thing, such as copy, share and move.
- Toolbars, across or down.
:::not
- Picking one of several. Use [Tabs](tabs).
- More actions than fit. Use a [Menu](menu).
:::end

::install
::usage LiquidButtonGroup

## Motion

The rim bulges round whichever action you are on and slides along with you. Moving to it with the keyboard does the same.

::props LiquidButtonGroup

`LiquidButtonGroupItem` is a plain button and takes everything a `button` does. `LiquidButtonGroupSeparator` draws the hairline between two of them.

## Accessibility

- It is a `group` with the name you give in `label`.
- Each action is an ordinary button with its own stop for Tab.
- Items that show only an icon need an `aria-label`.
