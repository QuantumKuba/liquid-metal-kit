---
title: Splash
component: LiquidSplash
description: A press throws drops of metal out from under the finger. Wrap anything that is pressed.
also: droplets, burst, particles, confetti, click effect
---
::preview splash

:::use
- The one press that deserves an answer: add to cart, like, send.
- A moment that lands without a press, such as a task being ticked off. Use `splashKey`.
:::not
- Every button on the page. Keep it for one or two.
- Something destructive. A splash reads as a small celebration.
:::end

::install
::usage LiquidSplash

## Motion

The drops leave the place the press landed as one piece and tear apart as they go. They slow in the air, sink a little, and shrink away within about a second. Press again while they are flying and more join them.

## Without a press

Change `splashKey` and it splashes from its middle. Here each box splashes when it becomes checked, and `press={false}` keeps the press itself quiet.

::preview splash-key

## Around anything

It takes any element. `count`, `reach` and `drop` set how many drops, how far they fly and how large they are.

::preview splash-any

::props LiquidSplash

## Accessibility

- The drops are decoration and hidden from screen readers. They never take a press away from what they wrap.
- With reduced motion there is no splash.
