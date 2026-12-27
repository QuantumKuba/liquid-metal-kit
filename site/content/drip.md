---
title: Drip
component: LiquidDrip
description: Wet metal around anything. Drops swell along its lower edge, let go and fall.
also: droplets, dripping, melt, wet, leak
---
::preview drip

:::use
- One thing on the page that should look freshly poured: a hero card, a price, a badge.
- Under a button or a logo that is metal already, with `thickness={0}`.
:::not
- Every card in a list. One dripping thing is a detail; ten are a leak.
- Above text people need to read. The drops fall over whatever is under the element.
:::end

::install
::usage LiquidDrip

## Motion

A drop starts as a swelling of the lower edge. It grows for about a second, hangs, then its neck gives way and it falls, drawn out by its own speed, and is gone after `fall` pixels. Drops form at uneven moments and in uneven sizes, so the edge never looks mechanical.

Leave room under it: the drops fall outside its box and take up no space of their own.

## Under something that is metal already

With `thickness={0}` it draws no rim. The drops come out from under whatever it holds. Set `rate` to 0 and the last ones fall, then it rests.

::preview drip-button

## Metals and weights

`drop` is how wide a drop is, `rate` how many let go each second, and `thickness` the rim they hang from.

::preview drip-metals

::props LiquidDrip

## Accessibility

- The drops are decoration and hidden from screen readers.
- With reduced motion no drops form, and the rim holds still.
