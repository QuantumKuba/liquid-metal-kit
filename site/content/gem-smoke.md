---
title: Gem smoke
component: LiquidGemSmoke
description: Coloured smoke curling inside a cut gem. A pointer stirs it, and a press puffs it.
also: shader, logo, smoke, effect
---
::preview gem-smoke tall

:::use
- A shape or logo that should feel alive.
- Something that is thinking, at a size where the smoke can be seen.
:::not
- Small sizes. Use a [Mark](mark).
- Text people need to read.
:::end

::install
::usage LiquidGemSmoke

## What it fills

Pick one: a `shape`, `image`, `path` with a `viewBox`, or `text` with a `font`. An image from another site has to allow it through CORS.

## Motion

Smoke rises inside the shape and leaks out round it. How much it curls is set apart for inside and outside. Moving the pointer stirs it, and a press sends up a puff.

## As a metal

`gemSmoke()` makes it into a material that any part can wear. See [Metal and colour](metal-and-colour#effects-as-a-metal). To try every setting, open the [Effects studio](effects-studio).

::props LiquidGemSmoke

Settings without a default come from the `preset`.

## Accessibility

- Give it a `label` when it says something, such as the name in a logo. Without one it counts as decoration.
- With reduced motion it holds still.
