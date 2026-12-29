---
title: Trail
component: LiquidTrail
description: A drop of metal that follows the pointer across its box and draws a tail of beads after it.
also: cursor, follow, pointer, droplets, comet
---
::preview trail

:::use
- A hero or an empty area that should answer the pointer.
- A playful surface people are meant to explore.
:::not
- Over text or controls people need to use. The metal passes over what the box holds.
- Touch-only screens as the only content. It follows a finger while it drags, and rests otherwise.
:::end

::install
::usage LiquidTrail

## Motion

The leading drop keeps up with the pointer. Each bead behind runs after the one in front of it, a little slower and a little smaller, so quick moves draw a long tail and slow ones keep it short. When the pointer leaves, the beads catch up and rest as one drop where it left.

It needs a height. A finger inside the box moves the drop and not the page. If the box fills most of a phone screen, give it `style={{ touchAction: 'pan-y' }}`, so that a swipe up or down still scrolls.

## Tails

`count` is how many beads, `size` the width of the first.

::preview trail-sizes

::props LiquidTrail

## Accessibility

- The trail is decoration and hidden from screen readers.
- With reduced motion the drop jumps to the pointer with no tail.
