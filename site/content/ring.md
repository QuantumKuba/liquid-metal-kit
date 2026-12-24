---
title: Ring
component: LiquidRing
description: A metal rim round anything, which flows while something is happening and rests when it is done.
also: border, outline, frame, focus
---
::preview ring

:::use
- Showing that something is working, round the thing itself.
- Framing a picture, an avatar or a player.
:::not
- Progress you can measure. Use a [Progress ring](progress).
- A pane with a background. Use a [Card](card).
:::end

::install
::usage LiquidRing

## Motion

With `flowing` the metal streams round the rim. Set it to `false` and it slows to rest over about a second, after which it costs nothing. The rim dents towards the pointer unless `interactive` is off.

For a circle, give `radius` a large number.

::props LiquidRing

## Accessibility

- The rim is decoration. If it means that something is busy, say so in words as well.
