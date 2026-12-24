# Popover

A small surface that grows out of its button, for a few words or a field.

```tsx
import { LiquidButton, LiquidPopover } from 'liquid-metal-kit';

export default function Invite() {
  return (
    <LiquidPopover trigger="Invite" label="Invite people">
      {(close) => (
        <>
          <strong>Invite people</strong>
          <p>Anyone with the link can read along.</p>
          <LiquidButton onClick={close} style={{ marginTop: 14 }}>Copy link</LiquidButton>
        </>
      )}
    </LiquidPopover>
  );
}
```

## When to use it

- A short form, such as a note or an invite.
- Details about the thing it opens from.

Not for:

- A list of actions. Use a [Menu](https://quantumkuba.github.io/liquid-metal-kit/docs/menu.md).
- A decision that has to be made now. Use a [Dialog](https://quantumkuba.github.io/liquid-metal-kit/docs/dialog.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidPopover, LiquidButton } from 'liquid-metal-kit';

<LiquidPopover trigger="Add a note" label="Add a note">
  {(close) => <LiquidButton onClick={close}>Save note</LiquidButton>}
</LiquidPopover>
```

## Motion

A drop leaves the button and swells into the panel. The neck between them holds until the panel is almost there, then snaps.

## Closing it

Pass a function as the child and it receives `close`. A press outside and Escape close it too.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `trigger` (required) | `ReactNode` |  | Label of the button that opens it. |
| `label` (required) | `string` |  | Accessible name of the panel. |
| `children` (required) | `ReactNode \| ((close: () => void) => ReactNode)` |  | Contents, or a function given `close`. |
| `side` | `'bottom' \| 'top'` | `'bottom'` | Which side it opens on, or comes from. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | How it lines up with that side. |
| `button` | `Omit<LiquidButtonProps, 'children' \| 'onClick'>` |  | Props for the button that opens it. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |
| `style` | `CSSProperties` |  | Style of the outer element. |

## Accessibility

- It is a `dialog` named by `label`.
- Focus moves into it, Tab stays inside, and closing puts focus back on the button.
- Put `data-autofocus` on what should get focus first.
