---
title: Vessel
component: LiquidVessel
description: Progress as a level. Metal rises in a vessel and slops as it comes. The number can ride on its surface.
also: progress, percent, percentage, loader, fill, tank, liquid, goal
---
::preview vessel

:::use
- Progress that is the main thing on the screen: an upload, an install, a goal.
- A level that stays, such as storage used or water drunk.
:::not
- A small sign of progress beside other things. Use [Progress](progress) or a [Bar](bar).
- A wait with no total. Use a [Loader](loader).
:::end

::install
::usage LiquidVessel

## Motion

Each step up lets a drop fall into the vessel. It lands, the level jumps, and the push runs out as slop across the surface. At 100% the surface goes calm.

## The number

By itself the vessel shows only the level. With `showValue` the percentage sits on a float of frosted glass that rides on the surface and tips with the slop. The glass blurs and darkens what is under it, so the number reads the same over bright metal, dark metal or any effect. The switch above turns it on and off.

## Fill it with anything

`material` takes a metal, a mix of your own, or one of the effects in any preset.

::preview vessel-effects

## Any shape

`radius` squares it off, and `style` makes it a tube or cuts it to any outline with `clip-path`.

::preview vessel-shapes

## Your own words

Children go on the float in place of the percentage, and show whether or not `showValue` is set. `float={false}` keeps it in the middle, and `track` colours the empty part.

::preview vessel-content

::props LiquidVessel

## Accessibility

- It is a `progressbar` named by `label`, with the value from 0 to 100.
- The percentage on the float is hidden from screen readers, which have the value already. Words of your own on it are read.
- With reduced motion the level jumps to its value and the float holds still.
