# Button group

A few related actions in one body of metal that swells under the pointer.

```tsx
import { LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator } from 'liquid-metal-kit';

export default function Edit() {
  return (
    <LiquidButtonGroup label="Edit" size="lg">
      <LiquidButtonGroupItem>Copy</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Share</LiquidButtonGroupItem>
      <LiquidButtonGroupSeparator />
      <LiquidButtonGroupItem>Move</LiquidButtonGroupItem>
    </LiquidButtonGroup>
  );
}
```

## When to use it

- Two to five actions on the same thing, such as copy, share and move.
- Toolbars, across or down.

Not for:

- Picking one of several. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).
- More actions than fit. Use a [Menu](https://quantumkuba.github.io/liquid-metal-kit/docs/menu.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator } from 'liquid-metal-kit';

<LiquidButtonGroup label="Edit">
  <LiquidButtonGroupItem onClick={copy}>Copy</LiquidButtonGroupItem>
  <LiquidButtonGroupSeparator />
  <LiquidButtonGroupItem onClick={share}>Share</LiquidButtonGroupItem>
</LiquidButtonGroup>
```

## Motion

The rim bulges round whichever action you are on and slides along with you. Moving to it with the keyboard does the same.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` (required) | `string` |  | Accessible name. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size of the part. |
| `radius` | `number` | `10` | Corner radius, CSS px. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction the actions run in. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidButtonGroup` also passes on every other attribute of a `<div>`.

`LiquidButtonGroupItem` is a plain button and takes everything a `button` does. `LiquidButtonGroupSeparator` draws the hairline between two of them.

## Accessibility

- It is a `group` with the name you give in `label`.
- Each action is an ordinary button with its own stop for Tab.
- Items that show only an icon need an `aria-label`.
