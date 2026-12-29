# Trail

A drop of metal that follows the pointer across its box and draws a tail of beads after it.

```tsx
import { LiquidTrail } from 'liquid-metal-kit';

export default function Follow() {
  return (
    <LiquidTrail style={{ width: '100%', height: 260, borderRadius: 12 }}>
      <p style={{ position: 'absolute', inset: 'auto 0 14px', textAlign: 'center' }}>Move the pointer across</p>
    </LiquidTrail>
  );
}
```

## When to use it

- A hero or an empty area that should answer the pointer.
- A playful surface people are meant to explore.

Not for:

- Over text or controls people need to use. The metal passes over what the box holds.
- Touch-only screens as the only content. It follows a finger while it drags, and rests otherwise.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidTrail } from 'liquid-metal-kit';

<LiquidTrail style={{ height: 240 }} />
```

## Motion

The leading drop keeps up with the pointer. Each bead behind runs after the one in front of it, a little slower and a little smaller, so quick moves draw a long tail and slow ones keep it short. When the pointer leaves, the beads catch up and rest as one drop where it left.

It needs a height. A finger inside the box moves the drop and not the page. If the box fills most of a phone screen, give it `style={{ touchAction: 'pan-y' }}`, so that a swipe up or down still scrolls.

## Tails

`count` is how many beads, `size` the width of the first.

```tsx
import { LiquidTrail } from 'liquid-metal-kit';

// A long fine tail, and a short heavy one.
export default function Tails() {
  return (
    <div className="row" style={{ width: '100%', gap: 16 }}>
      <LiquidTrail count={12} size={16} material="chromatic" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
      <LiquidTrail count={3} size={44} material="gold" style={{ flex: '1 1 200px', height: 200, borderRadius: 12, border: '1px solid var(--line)' }} />
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | What it holds. |
| `count` | `number` | `7` | Beads in the trail, 2..12. |
| `size` | `number` | `26` | Width of the leading bead, CSS px. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidTrail` also passes on every other attribute of a `<div>`.

## Accessibility

- The trail is decoration and hidden from screen readers.
- With reduced motion the drop jumps to the pointer with no tail.
