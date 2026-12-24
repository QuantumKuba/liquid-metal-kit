# Badge

A small label in metal. Longer news can run through it.

```tsx
import { LiquidBadge } from 'liquid-metal-kit';

export default function Badges() {
  return (
    <div className="row">
      <LiquidBadge>New</LiquidBadge>
      <LiquidBadge variant="solid">Verified</LiquidBadge>
      <LiquidBadge run>Version 2 is out, with six new waves</LiquidBadge>
    </div>
  );
}
```

## When to use it

- A state or a kind, in one or two words.
- A line of news at the top of a page, with `run`.

Not for:

- Something to press. Use a [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md).
- A number that changes. Use a [Counter](https://quantumkuba.github.io/liquid-metal-kit/docs/counter.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidBadge } from 'liquid-metal-kit';

<LiquidBadge variant="solid">Verified</LiquidBadge>
```

## Motion

The metal flows slowly. With `run`, the text passes through and holds still under the pointer.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What it holds. |
| `run` | `boolean` | `false` | The text runs through the badge. It holds still under the pointer. |
| `seconds` | `number` | `9` | Seconds for one pass. |
| `variant` | `'solid' \| 'outline'` | `'outline'` | `solid` metal, or a metal `outline`. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidBadge` also passes on every other attribute of a `<span>`.

## Accessibility

- It is plain text to a screen reader. Text that runs is read once.
- With reduced motion, running text stands still.
