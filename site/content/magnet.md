---
title: Magnet
component: LiquidMagnet
description: What it holds leans towards the pointer as the pointer comes near, and swings back when it leaves.
also: magnetic button, attract, repel, hover, pull
---
::preview magnet

:::use
- The main action of a page, so that it meets the pointer halfway.
- Small round controls in a row, such as a dock.
:::not
- Text fields, or anything people aim at precisely. A target that moves is harder to hit.
- Rows of a list or a table.
:::end

::install
::usage LiquidMagnet

## Motion

The pull begins `reach` pixels from the edge and is strongest at the edge itself. The element moves at most `pull` pixels, on a spring, so it overshoots a little and settles. With `pole="push"` it backs away instead.

On a touch screen it answers a finger held on it or beside it, within the same `reach`. A finger that sets off sideways or slowly moves the magnet, and a flick up or down still scrolls the page.

It moves a wrapper and not the element's box, so nothing around it shifts. It uses no WebGL and works on any element.

## How far and how hard

::preview magnet-strength

## A row of them

::preview magnet-dock

::props LiquidMagnet

## Accessibility

- It never moves under the keyboard: focus and Tab leave it still.
- Reduced motion turns it off.
