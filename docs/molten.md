# Molten

Hard chrome stripes that bend round the outline, with red and blue pulling apart.

```tsx
import { useState } from 'react';
import { LiquidMolten, LiquidTabs, MOLTEN_PRESETS } from 'liquid-metal-kit';

type Preset = keyof typeof MOLTEN_PRESETS;
const PRESETS = (Object.keys(MOLTEN_PRESETS) as Preset[]).map((value) => ({ value, label: value }));

export default function Molten() {
  const [preset, setPreset] = useState<Preset>('oil');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidMolten preset={preset} style={{ width: '100%', height: 320, borderRadius: 16 }} />
      <LiquidTabs label="Preset" options={PRESETS} value={preset} onChange={setPreset} />
    </div>
  );
}
```

## When to use it

- A logo as the centre of a page.
- A backdrop of flowing metal, with the `backdrop` preset.

Not for:

- Small sizes. Use a [Mark](https://quantumkuba.github.io/liquid-metal-kit/docs/mark.md).
- Several on one page. One is a showpiece.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidMolten } from 'liquid-metal-kit';

<LiquidMolten image="/logo.svg" preset="noir" style={{ height: 320 }} label="Our logo" />
```

## What it fills

Pick one: `image`, `path` with a `viewBox`, `text` with a `font`, or a `shape`. Transparent parts of an image stay empty. An image from another site has to allow it through CORS.

## Motion

The stripes stream across the shape and bend round its edge. The pointer tilts them and pulls the colours further apart, and a press packs them closer.

## As a metal

`molten()` makes it into a material that any part can wear. See [Metal and colour](https://quantumkuba.github.io/liquid-metal-kit/docs/metal-and-colour.md). To try every setting, open the [Effects studio](https://quantumkuba.github.io/liquid-metal-kit/docs/effects-studio.md).

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `colorBack` (required) | `string` |  | Behind the metal: a hex colour, or `transparent`. |
| `colorTint` (required) | `string` |  | Burnt into the metal: white leaves it steel, darker colours deepen the shadows. `theme` takes the first accent of the surrounding `LiquidTheme`. |
| `repetition` (required) | `number` |  | Bands across the shape, 1 to 10. |
| `softness` (required) | `number` |  | Blur between bands, 0 (hard) to 1. |
| `shiftRed` (required) | `number` |  | How far red slides off the bands: -1 to 1 for chrome, up to 4 either way for oil. |
| `shiftBlue` (required) | `number` |  | How far blue slides off the bands: -1 to 1 for chrome, up to 4 either way for oil. |
| `distortion` (required) | `number` |  | Ripples in the bands, 0 to 1. |
| `contour` (required) | `number` |  | How strongly the bands bend round the edge, 0 to 1. |
| `angle` (required) | `number` |  | Direction the bands travel, 0 to 360 degrees. |
| `preset` | `'default' \| 'noir' \| 'backdrop' \| 'stripes' \| 'oil'` | `'default'` | Settings to start from. Everything else goes on top. |
| `colors` | `'theme'` |  | Short for `colorTint="theme"`. |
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

`LiquidMolten` also passes on every other attribute of a `<div>`.

Settings without a default come from the `preset`.

## Accessibility

- Give it a `label` when it says something, such as the name in a logo. Without one it counts as decoration.
- With reduced motion it holds still.
