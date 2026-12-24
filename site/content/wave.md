---
title: Wave
component: LiquidWave
description: Two views in one place, and liquid metal that carries one into the other.
also: transition, reveal, sweep, animation
---
::preview wave tall

:::use
- A card that turns into its answer, such as an order that becomes a receipt.
- Steps of a flow that stay in the same frame.
:::not
- Changing the whole page. Use a [Page turn](page-turn).
- Views people switch between all day. Even a good wave gets long.
:::end

::install
::usage LiquidWave

## The six waves

| Wave | What it does |
| --- | --- |
| `tide` | A heavy swell rises from below, throws drops ahead and drains away. |
| `pour` | Metal runs over the edge. Fingers stretch, and beads pinch off and fall. |
| `sweep` | A smooth blade glides across and leaves ribbons that snap into beads. |
| `crown` | A drop lands where you press and bursts into a crown. |
| `drops` | Beads gather, join, and open like lenses onto the next view. |
| `flood` | A rope of metal runs out from where you press. |

`from` changes where it starts: a side, `press`, or a point.

## Motion

The view leans in first. Then the metal crosses it, bending and blurring what it passes, and leaves some of itself on the edges for a moment. Change `open` on the way and the wave turns round where it is.

## Over one view

Leave out `next` and the wave passes over the view and changes nothing. A ref gives you `pulse()` to send one.

::preview wave-pulse

## By hand

`scrub` holds the wave at a point from 0 to 1, so a drag or a scroll can drive it.

::preview wave-scrub tall

::props LiquidWave

Give both views a background of their own, and the whole thing a height.

## Accessibility

- The hidden view is out of reach for the keyboard and for screen readers.
- If focus was inside the view that left, it moves into the new one.
- With reduced motion the views fade instead.
