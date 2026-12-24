---
title: Mark
component: LiquidMark
description: Your logo or icon cast in metal, from its SVG path.
also: logo, icon, SVG
---
::preview mark

:::use
- A logo in a header or on a cover.
- One icon that deserves it.
:::not
- Every icon on a page. Use plain SVG.
- A logo as a large showpiece. Try [Molten](molten), [Heatmap](heatmap) or [Gem smoke](gem-smoke).
:::end

::install
::usage LiquidMark

## Your own path

Open the SVG and copy the `d` of its `path`, and the last two numbers of its `viewBox`. If there are several paths, join them into one string with a space. Holes stay holes.

## Motion

The surface swells after a pointer that crosses it, harder when it moves faster, and rings out when it stops.

::props LiquidMark

## Accessibility

- With `label` it is an image with that name. Without it, it counts as decoration.
