---
title: Carousel
component: LiquidCarousel
description: Slides you drag, flick or step through, with a marker that stretches from dot to dot.
also: slider, gallery, slideshow, swipe
---
::preview carousel

:::use
- A handful of equals to browse, such as quotes or pictures.
:::not
- Anything that must be seen. Most people look at the first slide only.
- Comparing things side by side. Use a grid of [Cards](card).
:::end

::install
::usage LiquidCarousel

## Motion

Slides shrink and fade a little as they leave the middle. The marker under them is a drop that follows the drag exactly, with a tail that catches up.

## Playing by itself

With `interval` it gets a play button. It never starts by itself, and it stops as soon as someone takes over.

::props LiquidCarousel

`children` has to be a list, one entry for each slide.

## Accessibility

- It is announced as a carousel, and each slide as its number of the total.
- Arrow keys step through it, and so do the buttons and the dots.
