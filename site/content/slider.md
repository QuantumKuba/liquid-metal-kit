---
title: Slider
component: LiquidSlider
description: The thumb is the bulging end of the metal in the track. Move fast and it tears off for a moment.
also: range, volume, track
---
::preview slider

:::use
- A number where the feel matters more than the exact figure, such as volume or strength.
:::not
- Exact numbers. Use an [Input](input).
- Confirming something. Use [Slide to confirm](slide-to-confirm).
:::end

::install
::usage LiquidSlider

## Motion

The thumb goes where you put it at once, and the metal behind it follows more slowly. Jump far enough and a drop is left on the way, until the rest catches up. The number above rolls to its new value.

::props LiquidSlider

## Accessibility

- A real range input lies under the metal, so arrow keys, Page Up, Page Down, Home and End work.
- `label` is its name, also with `showValue={false}`.
