# Loader

Waiting with no number to show. Metal that keeps running, joining and parting.

```tsx
import { LiquidLoader } from 'liquid-metal-kit';

export default function Waiting() {
  return (
    <div className="row" style={{ gap: 72 }}>
      <LiquidLoader label="Loading your library" size={56} />
      <LiquidLoader label="Sending" variant="beads" size={56} />
    </div>
  );
}
```

## When to use it

- A wait whose length is not known.
- Beside the words that say what is being waited for.

Not for:

- A wait with a known total. Use a [Vessel](https://quantumkuba.github.io/liquid-metal-kit/docs/vessel.md), [Digits](https://quantumkuba.github.io/liquid-metal-kit/docs/digits.md), [Progress](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md) or a [Bar](https://quantumkuba.github.io/liquid-metal-kit/docs/bar.md).
- Inside a button. [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md) shows by itself that it is busy.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidLoader } from 'liquid-metal-kit';

<LiquidLoader label="Loading your library" />
<LiquidLoader label="Sending" variant="beads" size={28} />
```

## Motion

`orbit` is a comet: a head of metal runs round a figure of eight and six smaller beads follow it, joined into one tail that crosses itself in the middle. `beads` is three drops in a row that pass a swell along, each rising and stretching in turn and touching its neighbour as it comes down.

## Sizes

`size` is the height in pixels, from a line of text to the middle of a page.

```tsx
import { LiquidLoader } from 'liquid-metal-kit';

// From the size of a line of text to the size of a page, each in a metal of its own.
export default function Sizes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" size={20} />
        <LiquidLoader label="Loading" size={36} material="gold" />
        <LiquidLoader label="Loading" size={72} material="chromatic" />
      </div>
      <div className="row" style={{ gap: 40 }}>
        <LiquidLoader label="Loading" variant="beads" size={20} />
        <LiquidLoader label="Loading" variant="beads" size={36} material="gold" />
        <LiquidLoader label="Loading" variant="beads" size={72} material="chromatic" />
      </div>
    </div>
  );
}
```

## Beside words

```tsx
import { LiquidCard, LiquidLoader } from 'liquid-metal-kit';

// Beside the words that say what is being waited for.
export default function Inline() {
  return (
    <LiquidCard style={{ width: 'min(340px, 100%)' }}>
      <div className="row apart">
        <div><h3>Reading 214 pages</h3><p>This takes about a minute.</p></div>
        <LiquidLoader label="Reading" variant="beads" size={30} />
      </div>
    </LiquidCard>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Accessible name: what is being waited for. |
| `variant` | `'orbit' \| 'beads'` | `'orbit'` | `orbit` runs a comet of metal round a figure of eight. `beads` passes a swell along a row of three. |
| `size` | `number` | `40` | Height, CSS px. The width follows. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidLoader` also passes on every other attribute of a `<div>`.

## Accessibility

- It is a `progressbar` with no value, named by `label`, and marked busy.
- With reduced motion the metal holds still. Keep the words that say what is happening.
