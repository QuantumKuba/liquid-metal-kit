# Heatmap

Heat climbs through a logo, a word or a shape in bands, and glows past its edge.

```tsx
import { useState } from 'react';
import { HEATMAP_PRESETS, LiquidHeatmap, LiquidTabs } from 'liquid-metal-kit';

type Preset = keyof typeof HEATMAP_PRESETS;
const PRESETS = (Object.keys(HEATMAP_PRESETS) as Preset[]).map((value) => ({ value, label: value }));

export default function Heat() {
  const [preset, setPreset] = useState<Preset>('infra');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidHeatmap text="metal" font="800 Inter" preset={preset} outerGlow={0.7} style={{ width: '100%', height: 320, borderRadius: 16 }} />
      <LiquidTabs label="Preset" options={PRESETS} value={preset} onChange={setPreset} />
    </div>
  );
}
```

## When to use it

- One big word or logo on a cover.

Not for:

- Text people need to read. It is a picture to a screen reader, and only if you name it.
- Small sizes. Use a [Mark](https://quantumkuba.github.io/liquid-metal-kit/docs/mark.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidHeatmap } from 'liquid-metal-kit';

<LiquidHeatmap text="metal" font="800 Inter" preset="infra" outerGlow={0.7} style={{ height: 320 }} />
```

## What it fills

Pick one: `text` with a `font`, `path` with a `viewBox`, an `image`, or a `shape`. An image from another site has to allow it through CORS.

## Motion

Heat travels through the shape in the direction of `angle`. The pointer is a warm hand: the heat gathers under it, and a press makes it flare.

## As a metal

`heatmap()` makes the same heat into a material that any part can wear. See [Metal and colour](https://quantumkuba.github.io/liquid-metal-kit/docs/metal-and-colour.md). To try every setting, open the [Effects studio](https://quantumkuba.github.io/liquid-metal-kit/docs/effects-studio.md).

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `colors` (required) | `EffectColors` |  | 1 to 10 hex colours from cool to hot, or `theme`. |
| `colorBack` (required) | `string` |  | What cold looks like, a hex colour. `transparent` lets the page through. |
| `contour` (required) | `number` |  | Heat along the inside of the outline, 0..1. |
| `angle` (required) | `number` |  | Where the heat travels, 0..360 degrees. |
| `noise` (required) | `number` |  | Grain, 0..1. |
| `innerGlow` (required) | `number` |  | How much of the shape is hot, 0..1. |
| `outerGlow` (required) | `number` |  | How far heat spreads around the shape, 0..1. |
| `preset` | `'default' \| 'sepia' \| 'infra' \| 'aurora' \| 'mono'` | `'default'` | Settings to start from. Any other prop replaces its own. |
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

`LiquidHeatmap` also passes on every other attribute of a `<div>`.

Settings without a default come from the `preset`.

## Accessibility

- Give it a `label` when it says something, such as the name in a logo. Without one it counts as decoration.
- With reduced motion it holds still.
