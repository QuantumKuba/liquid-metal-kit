---
title: Progress bar
component: LiquidBar
description: Linear progress. A jump throws a droplet ahead, and the bar catches up with it.
also: progress bar, loader, loading, upload
---
::preview bar

:::use
- Downloads, uploads and steps, across the width of what they belong to.
:::not
- An unknown total. Use a [Progress ring](progress) with `value={null}`.
- A value people can change. Use a [Slider](slider).
:::end

::install
::usage LiquidBar

## Motion

Small steps move the end smoothly. A big step throws a droplet to the new place, joined to the bar by a thread, and the bar runs after it and swallows it.

::props LiquidBar

## Accessibility

- It is a `progressbar` named by `label`, with the value as a percentage.
