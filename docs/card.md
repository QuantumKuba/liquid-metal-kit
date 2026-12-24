# Card

A pane with a metal rim that leans to the pointer, and a light that follows it.

```tsx
import { LiquidCard } from 'liquid-metal-kit';

export default function Plan() {
  return (
    <LiquidCard style={{ width: 'min(340px, 100%)' }}>
      <h3>Studio</h3>
      <p>Unlimited projects, five people, and every metal.</p>
    </LiquidCard>
  );
}
```

## When to use it

- One thing that should stand out, such as a plan or a result.
- A form that is the point of the page.

Not for:

- Every box on a page. Metal round everything stands out nowhere.
- A frame without a panel behind it. Use a [Ring](https://quantumkuba.github.io/liquid-metal-kit/docs/ring.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidCard } from 'liquid-metal-kit';

<LiquidCard><h3>Card title</h3><p>The rim leans to the pointer.</p></LiquidCard>
```

## Motion

Near the edge the rim leans towards the pointer and springs back when it leaves. A soft light inside follows the pointer.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | What it holds. |
| `flowing` | `boolean` |  | true flows; false slows to rest over about a second, then uses no frames. |
| `thickness` | `number` |  | Thickness of the metal, CSS px. |
| `radius` | `number` | `14` | Corner radius, CSS px. Use a large number for a pill or circle. |
| `interactive` | `boolean` |  | The rim yields to the pointer and springs back. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidCard` also passes on every other attribute of a `<div>`.

These are the props of a [Ring](https://quantumkuba.github.io/liquid-metal-kit/docs/ring.md). For a card, `radius` starts at 14.

## Accessibility

- It is a plain box and adds nothing for a screen reader. Use headings inside it as you would anywhere.
