---
title: Counter
component: LiquidCounter
description: A number whose digits roll to their new value.
also: stepper, number input, quantity, spinner, increment
---
::preview counter

:::use
- Totals, prices and scores that change while you watch.
:::not
- Numbers that never change. Write them as text.
- Values that change many times a second. The digits never come to rest.
:::end

::install
::usage LiquidCounter

## Motion

Each digit is a small wheel. The ones stay in their place when the number grows longer, so only what changed moves. It has no metal of its own and takes the colour and size of the text around it.

## Writing numbers

`format` takes the options of `Intl.NumberFormat`, so currencies, percentages and units work. `locales` decides on commas and points.

::props LiquidCounter

## Accessibility

- A screen reader gets the whole number, not the digits.
- It is not announced when it changes. Wrap it in `aria-live="polite"` if it should be.
