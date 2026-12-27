---
title: Ferrofluid
component: LiquidFerrofluid
description: A drop of metal that answers a magnet. It leans towards it and raises a crown of spikes at it.
also: magnet, magnetic, spikes, ferro, pointer, hero
---
::preview ferrofluid tall

:::use
- A showpiece: the top of a landing page, an empty state, a 404.
- Showing a strength or a nearness as something you can see, with `magnet` and `strength`.
:::not
- Behind text. The spikes reach well outside the drop.
- More than one or two on a screen.
:::end

::install
::usage LiquidFerrofluid

## Motion

The pointer is the magnet. As it comes near, the drop leans towards it and spikes grow out of the side that faces it, longest where they point straight at it. Bring the magnet right over the drop and it bristles all the way round. No two spikes answer alike, so the crown shivers as it turns.

While no pointer is over it, a magnet of its own wanders round the drop, so it is never still. `flowing={false}` lets it rest.

It needs a height.

## A magnet you place

Give `magnet` as shares of the box, from its top left, and the pointer is ignored. Values outside 0..1 put the magnet outside the box.

::preview ferrofluid-magnet

## Kinds

::preview ferrofluid-metals

::props LiquidFerrofluid

## Accessibility

- It is decoration and hidden from screen readers.
- With reduced motion it is a still drop until a magnet comes, and then shows the spikes without the shiver.
