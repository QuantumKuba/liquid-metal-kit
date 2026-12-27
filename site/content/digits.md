---
title: Digits
component: LiquidDigits
description: A number in one piece of metal, with smooth round numerals. When it changes, the new number is poured down through the old one.
also: percent, percentage, number, numerals, counter, loader, clock, chrome type
---
::preview digits

:::use
- A percentage that is the loader: one large number and nothing else.
- A figure that is the point of the page, such as a price, a score, a total or a clock.
:::not
- Numbers in running text or tables. Use a [Counter](counter).
- Words. It is made for numerals and the signs that go with them.
:::end

::install
::usage LiquidDigits

## Motion

A number is one piece of metal: round numerals, each bent from a single tube.

When the value changes, the new number is poured in from the top. A front runs down through the piece: above it the metal already has its new shape, below it still the old one, and at the front itself the two run together in a swell. Numerals that stay the same only bulge for a moment as the front passes through them.

Each numeral is shaped once and kept. A change only sets shapes it already has side by side, so nothing is measured or read back while the page is running.

## Keeping its width

With `places` the number always takes at least that many places. A loader then holds its width from 0% to 100%.

::preview digits-loader

## The numerals

The kit draws its own round numerals. With `font` it takes them from any font the page has loaded, in any weight.

::preview digits-shapes

## Any number

`format` takes the options of `Intl.NumberFormat`: money, separators, a fixed number of places.

::preview digits-kinds

## In an effect

`material` takes a metal, a mix of your own, or one of the effects.

::preview digits-effects

## A clock

Several can stand side by side.

::preview digits-clock

::props LiquidDigits

## Accessibility

- Screen readers get the number as text. The metal is hidden from them.
- With reduced motion the new number is there at once.
- Without WebGL2 the number is set in still metal.
