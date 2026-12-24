---
title: Molten
component: LiquidMolten
description: Hard chrome stripes that bend round the outline, with red and blue pulling apart.
also: shader, logo, liquid metal, effect
---
::preview molten tall

:::use
- A logo as the centre of a page.
- A backdrop of flowing metal, with the `backdrop` preset.
:::not
- Small sizes. Use a [Mark](mark).
- Several on one page. One is a showpiece.
:::end

::install
::usage LiquidMolten

## What it fills

Pick one: `image`, `path` with a `viewBox`, `text` with a `font`, or a `shape`. Transparent parts of an image stay empty. An image from another site has to allow it through CORS.

## Motion

The stripes stream across the shape and bend round its edge. The pointer tilts them and pulls the colours further apart, and a press packs them closer.

## As a metal

`molten()` makes it into a material that any part can wear. See [Metal and colour](metal-and-colour#effects-as-a-metal). To try every setting, open the [Effects studio](effects-studio).

::props LiquidMolten

Settings without a default come from the `preset`.

## Accessibility

- Give it a `label` when it says something, such as the name in a logo. Without one it counts as decoration.
- With reduced motion it holds still.
