---
title: Heatmap
component: LiquidHeatmap
description: Heat climbs through a logo, a word or a shape in bands, and glows past its edge.
also: shader, logo, thermal, effect
---
::preview heatmap tall

:::use
- One big word or logo on a cover.
:::not
- Text people need to read. It is a picture to a screen reader, and only if you name it.
- Small sizes. Use a [Mark](mark).
:::end

::install
::usage LiquidHeatmap

## What it fills

Pick one: `text` with a `font`, `path` with a `viewBox`, an `image`, or a `shape`. An image from another site has to allow it through CORS.

## Motion

Heat travels through the shape in the direction of `angle`. The pointer is a warm hand: the heat gathers under it, and a press makes it flare.

## As a metal

`heatmap()` makes the same heat into a material that any part can wear. See [Metal and colour](metal-and-colour#effects-as-a-metal). To try every setting, open the [Effects studio](effects-studio).

::props LiquidHeatmap

Settings without a default come from the `preset`.

## Accessibility

- Give it a `label` when it says something, such as the name in a logo. Without one it counts as decoration.
- With reduced motion it holds still.
