---
title: Loader
component: LiquidLoader
description: Waiting with no number to show. Metal that keeps running, joining and parting.
also: spinner, loading, busy, indeterminate, dots
---
::preview loader

:::use
- A wait whose length is not known.
- Beside the words that say what is being waited for.
:::not
- A wait with a known total. Use a [Vessel](vessel), [Digits](digits), [Progress](progress) or a [Bar](bar).
- Inside a button. [Button](button) shows by itself that it is busy.
:::end

::install
::usage LiquidLoader

## Motion

`orbit` is a comet: a head of metal runs round a figure of eight and six smaller beads follow it, joined into one tail that crosses itself in the middle. `beads` is three drops in a row that pass a swell along, each rising and stretching in turn and touching its neighbour as it comes down.

## Sizes

`size` is the height in pixels, from a line of text to the middle of a page.

::preview loader-sizes

## Beside words

::preview loader-inline

::props LiquidLoader

## Accessibility

- It is a `progressbar` with no value, named by `label`, and marked busy.
- With reduced motion the metal holds still. Keep the words that say what is happening.
