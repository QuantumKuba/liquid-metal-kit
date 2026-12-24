---
title: Card
component: LiquidCard
description: A pane with a metal rim that leans to the pointer, and a light that follows it.
also: panel, tile, box, container
---
::preview card

:::use
- One thing that should stand out, such as a plan or a result.
- A form that is the point of the page.
:::not
- Every box on a page. Metal round everything stands out nowhere.
- A frame without a panel behind it. Use a [Ring](ring).
:::end

::install
::usage LiquidCard

## Motion

Near the edge the rim leans towards the pointer and springs back when it leaves. A soft light inside follows the pointer.

::props LiquidCard

These are the props of a [Ring](ring). For a card, `radius` starts at 14.

## Accessibility

- It is a plain box and adds nothing for a screen reader. Use headings inside it as you would anywhere.
