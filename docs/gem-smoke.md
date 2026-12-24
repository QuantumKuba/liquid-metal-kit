# Gem smoke

Coloured smoke curling inside a cut gem. A pointer stirs it, and a press puffs it.

```tsx
import { useState } from 'react';
import { GEM_SMOKE_PRESETS, LiquidGemSmoke, LiquidTabs } from 'liquid-metal-kit';

type Preset = keyof typeof GEM_SMOKE_PRESETS;
const PRESETS = (Object.keys(GEM_SMOKE_PRESETS) as Preset[]).map((value) => ({ value, label: value }));

export default function Smoke() {
  const [preset, setPreset] = useState<Preset>('opal');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidGemSmoke shape="diamond" preset={preset} style={{ width: '100%', height: 320, borderRadius: 16 }} />
      <LiquidTabs label="Preset" options={PRESETS} value={preset} onChange={setPreset} />
    </div>
  );
}
```

## When to use it

- A shape or logo that should feel alive.
- Something that is thinking, at a size where the smoke can be seen.

Not for:

- Small sizes. Use a [Mark](https://quantumkuba.github.io/liquid-metal-kit/docs/mark.md).
- Text people need to read.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidGemSmoke } from 'liquid-metal-kit';

<LiquidGemSmoke shape="diamond" preset="opal" style={{ height: 320 }} />
```

## What it fills

Pick one: a `shape`, `image`, `path` with a `viewBox`, or `text` with a `font`. An image from another site has to allow it through CORS.

## Motion

Smoke rises inside the shape and leaks out round it. How much it curls is set apart for inside and outside. Moving the pointer stirs it, and a press sends up a puff.

## As a metal

`gemSmoke()` makes it into a material that any part can wear. See [Metal and colour](https://quantumkuba.github.io/liquid-metal-kit/docs/metal-and-colour.md). To try every setting, open the [Effects studio](https://quantumkuba.github.io/liquid-metal-kit/docs/effects-studio.md).

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `colors` (required) | `EffectColors` |  | Smoke from thin to dense, 1 to 6 colours, or `theme`. |
| `colorBack` (required) | `string` |  | Behind everything. `#rrggbbaa` or `transparent` lets the page through. |
| `colorInner` (required) | `string` |  | What the gem itself is made of, under the smoke. |
| `innerDistortion` (required) | `number` |  | How much the smoke curls inside the shape, 0..1. |
| `outerDistortion` (required) | `number` |  | How much it curls outside the shape, 0..1. |
| `outerGlow` (required) | `number` |  | Smoke around the shape, 0..1. |
| `innerGlow` (required) | `number` |  | Smoke within the shape, 0..1. |
| `offset` (required) | `number` |  | Moves the smoke inside up or down, -1..1. |
| `angle` (required) | `number` |  | Which way it rises, 0..360 degrees. |
| `size` (required) | `number` |  | Size of the cloud against the shape, 0..1. |
| `preset` | `'default' \| 'fire' \| 'fluorescent' \| 'infrared' \| 'opal'` | `'default'` | Settings to start from. Any prop below replaces its own. |
| `speed` | `number` | `1` | 1 is the normal pace, 0 holds still, below 0 runs back. |
| `flowing` | `boolean` | `true` | Lets it come to rest, and picks it up again. |
| `fit` | `'contain' \| 'cover'` | `'contain'` | How the shape sits in the box. |
| `scale` | `number` |  | Size of the shape within the box. |
| `rotation` | `number` | `0` | Degrees. |
| `offsetX` | `number` | `0` | Shares of the box, -1..1. |
| `offsetY` | `number` | `0` | Moves the shape up or down, as a share of the box, -1..1. |
| `interactive` | `boolean` | `true` | React to the pointer. Default true. |
| `label` | `string` |  | Accessible name. Leave out when it is only decoration. |
| `children` | `ReactNode` |  | Shown on top. |
| `image` | `string \| Blob` |  | An image address or file. Its transparent parts stay empty. Other sites have to allow it (CORS). |
| `path` | `string` |  | SVG path data, with the size of its coordinate space. |
| `viewBox` | `readonly [number, number]` |  | Width and height of the coordinate space of `path`. |
| `text` | `string` |  | Words, set in `font` (a CSS font without the size, such as `800 Inter`). |
| `font` | `string` |  | Font of `text`, as in CSS and without a size. |
| `shape` | `'none' \| 'circle' \| 'daisy' \| 'diamond' \| 'metaballs' \| 'drop' \| 'ring'` |  | A ready shape to fill. |

`LiquidGemSmoke` also passes on every other attribute of a `<div>`.

Settings without a default come from the `preset`.

## Accessibility

- Give it a `label` when it says something, such as the name in a logo. Without one it counts as decoration.
- With reduced motion it holds still.
