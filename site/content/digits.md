---
title: Digits
component: LiquidDigits
description: A number as moulds of seven channels. When it changes, metal runs out of the channels it leaves and into the ones it needs.
also: percent, percentage, number, counter, loader, seven segment, display, clock
---
::preview digits

:::use
- A percentage that is the loader: one large number and nothing else.
- A figure that is the point of the page, such as a price, a score, a total or a clock.
:::not
- Numbers in running text or tables. Use a [Counter](counter).
- Words. The moulds hold numerals, and anything else is set as plain text beside them.
:::end

::install
::usage LiquidDigits

## Motion

Each numeral is a mould: seven channels between six corners, which show faintly while they are empty. A number is the metal lying in some of them.

When the value changes, only the channels that differ move. Metal runs out of the ones the new numeral does not need, towards a corner that keeps some, and then runs into the ones it does need from a corner that is already wet. The front of the running metal is a bead a little fatter than what follows it. A 5 becomes a 6 by one channel filling; an 8 becomes a 1 by five of them draining.

Nothing is measured or redrawn from a font when the number changes, so a number that changes every frame costs no more than one that holds still.

## Keeping its width

With `places` the number always takes at least that many places, and the unused ones on the left stay as empty moulds. A loader then holds its width from 0% to 100%.

::preview digits-loader

## Any number

`format` takes the options of `Intl.NumberFormat`. The moulds hold numerals, a decimal point, a separator, a minus and a percent sign. Anything else, such as a currency sign, is set as plain text beside them. `mould={false}` hides the empty channels.

::preview digits-kinds

## A clock

Several can stand side by side. Each second only the channels that differ move.

::preview digits-clock

::props LiquidDigits

## Accessibility

- Screen readers get the number as text. The moulds and the metal are hidden from them.
- With reduced motion the metal is in its new channels at once.
- Without WebGL2 the filled channels are drawn in plain grey.
