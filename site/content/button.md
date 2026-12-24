---
title: Button
component: LiquidButton
description: A button with weight. It sinks under a press, stretches when you drag it, and shows by itself that it is busy.
also: CTA, click, press
---
::preview button

:::use
- The main action of a view, as solid metal.
- Everything beside it, as an outline.
- Links that should look like buttons, with `href`.
:::not
- One important action with its own stages. Use an [Action button](action-button).
- Several small actions side by side. Use a [Button group](button-group).
- Switching between views. Use [Tabs](tabs).
:::end

::install
::usage LiquidButton

## Motion

Press it and the metal sinks about 3 px. Hold and drag, and it stretches after the pointer, then swings back when you let go. Set `pull={false}` to keep it still under a drag. Each movement is a spring, so a second press picks up where the first one was.

## Waiting

Return a promise from `onClick`. A bead of metal runs round the button and further presses are ignored until the promise settles.

::preview button-busy

## Sizes and icons

`sm` is 32 px high, `md` 40, `lg` 48 and `xl` 64. Leave out the text and the button becomes a square for its icon.

::preview button-sizes

::props LiquidButton

## Accessibility

- It is a real `button`, or a real link when you pass `href`.
- While it waits it is marked `aria-busy`.
- An icon alone says nothing, so give it an `aria-label`.
- A keyboard focus ring is included.
