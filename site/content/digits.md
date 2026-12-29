---
title: Digits
component: LiquidDigits
description: A number in one piece of metal, with smooth round numerals. When it changes, its metal becomes the new number, in one of six ways.
also: percent, percentage, number, morph, transition, numerals, counter, loader, clock, chrome type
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

When the value changes, the new number is poured in from the top, unless you pick [another way](#ways-to-change). A front runs down through the piece: above it the metal already has its new shape, below it still the old one, and at the front itself the two run together in a swell. Numerals that stay the same only bulge for a moment as the front passes through them.

Each numeral is shaped once and kept. A change only sets shapes it already has side by side, so nothing is measured or read back while the page is running.

## Ways to change

`change` picks how one number becomes the next. Only the numerals that differ move, except in a melt, which takes the whole number along.

- `pour`: the new number runs down through the old one.
- `bead`: each numeral draws itself together into a drop, and the next one runs out of it.
- `whirl`: each numeral is stirred into a whirlpool and unwinds as the next.
- `melt`: the number sinks into a pool and the new one rises from it.
- `burst`: the metal flies apart in drops, which gather as the new number.
- `spikes`: each numeral draws into a ball that bristles like ferrofluid, then settles.

::preview digits-changes

The first three are quiet enough for a loader. Keep the other three for a number that is an event: a final score, a total, a record. A change that is still running when the next value comes is finished first, only faster.

## Keeping its width

All numerals are equally wide, so a number stays where it is while it counts. With `places` it also takes at least that many places, and a loader holds its width from 0% to 100%. Without it, the box glides to its new width when the number gains or loses one, and whatever stands beside it moves along.

Where there is no room for the whole number at its `size`, such as on a phone, it is drawn smaller and never cut off.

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
