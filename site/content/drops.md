---
title: Drops
component: LiquidDrops
description: Loose metal that wanders, joins and splits, for empty and waiting moments.
also: blob, metaballs, empty state, loading
---
::preview drops

:::use
- An empty page, before there is anything to show.
- A long wait, where a ring would feel small.
:::not
- Waiting inside a button or a field. They show it themselves.
- A background behind text. The drops pass under the words and make them hard to read.
:::end

::install
::usage LiquidDrops

## Motion

The drops circle each other, join when they touch and pull apart again. They follow the pointer, and a press scatters them. With `active={false}` they gather into one drop that comes to rest.

::props LiquidDrops

It needs a height.

## Accessibility

- The drops are decoration and hidden from screen readers. Say in words what is being waited for.
