# Mark

Your logo or icon cast in metal, from its SVG path.

```tsx
import { LiquidMark } from 'liquid-metal-kit';

export default function Logo() {
  return <LiquidMark path="M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z" viewBox={[64, 64]} size={150} label="Drop" />;
}
```

## When to use it

- A logo in a header or on a cover.
- One icon that deserves it.

Not for:

- Every icon on a page. Use plain SVG.
- A logo as a large showpiece. Try [Molten](https://quantumkuba.github.io/liquid-metal-kit/docs/molten.md), [Heatmap](https://quantumkuba.github.io/liquid-metal-kit/docs/heatmap.md) or [Gem smoke](https://quantumkuba.github.io/liquid-metal-kit/docs/gem-smoke.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidMark } from 'liquid-metal-kit';

<LiquidMark path="M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z" viewBox={[64, 64]} size={96} label="Drop" />
```

## Your own path

Open the SVG and copy the `d` of its `path`, and the last two numbers of its `viewBox`. If there are several paths, join them into one string with a space. Holes stay holes.

## Motion

The surface swells after a pointer that crosses it, harder when it moves faster, and rings out when it stops.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `path` (required) | `string` |  | SVG path data. |
| `viewBox` (required) | `readonly [number, number]` |  | Width and height of the path's coordinate space. |
| `size` | `number` | `48` | Rendered height, CSS px; width follows the viewBox. |
| `flowing` | `boolean` | `true` | Whether the metal flows or rests. |
| `label` | `string` |  | Accessible name. Leave out when decorative. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidMark` also passes on every other attribute of a `<span>`.

## Accessibility

- With `label` it is an image with that name. Without it, it counts as decoration.
