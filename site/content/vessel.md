---
title: Vessel
component: LiquidVessel
description: Progress as a level. Metal rises in a vessel and slops as it comes, with the percentage inside.
also: progress, percent, percentage, loader, fill, tank, liquid
---
::preview vessel

:::use
- Progress that is the main thing on the screen: an upload, an install, a goal.
- A level that stays, such as storage used.
:::not
- A small sign of progress beside other things. Use [Progress](progress) or a [Bar](bar).
- A wait with no total. Use a [Loader](loader).
:::end

::install
::usage LiquidVessel

## Motion

Each step up lets a drop fall into the vessel. It lands, the level jumps, and the push runs out as slop across the surface. The number rolls to its new value and is cut at the surface: light above the metal, dark where the metal has risen over it. At 100% the surface goes calm.

## Shapes

`radius` squares it off, and `style` can make it a tube. `showValue={false}` leaves the number out.

::preview vessel-shapes

::props LiquidVessel

## Accessibility

- It is a `progressbar` named by `label`, with the value from 0 to 100.
- With reduced motion the level jumps to its value and holds still.
