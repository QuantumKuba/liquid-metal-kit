---
title: Digits
component: LiquidDigits
description: A number cast in metal. When it changes, the old numerals melt into the new ones.
also: percent, percentage, number, counter, loader, morph
---
::preview digits

:::use
- A percentage that is the loader: one large number and nothing else.
- A figure that is the point of the page, such as a price, a score or a total.
:::not
- Numbers in running text or tables. Use a [Counter](counter).
- Many at once. Each is a surface of its own.
:::end

::install
::usage LiquidDigits

## Motion

The numerals are one piece of metal. When the value changes they do not swap: they swell, run together, and every part of the old figure flows to the nearest part of the new one, so a 3 closes into an 8 and a 9 thins into a 1. It takes a little over half a second. A new value that arrives on the way carries on from the shape the metal has at that moment.

## Any number

`format` takes the options of `Intl.NumberFormat`, and `font` any font the page has loaded.

::preview digits-kinds

## With a bar

::preview digits-loader

::props LiquidDigits

## Accessibility

- Screen readers get the number as text. The metal is hidden from them.
- With reduced motion the numerals change at once.
