---
title: Switch
component: LiquidSwitch
description: On or off, at once. The knob is a drop that stretches as it crosses.
also: toggle, on off
---
::preview switch

:::use
- Settings that take effect the moment you change them.
:::not
- Answers in a form that is sent later. Use a [Checkbox](checkbox).
- A choice between two named things. Use [Tabs](tabs).
:::end

::install
::usage LiquidSwitch

## Motion

The front of the drop reaches the other side first and pulls the rest after it. When it is on, the metal flows. When it is off, it rests.

::props LiquidSwitch

## Accessibility

- It is a button with the role `switch`, and says whether it is on.
- `label` is its name but is not shown, so put visible text beside it.
