# Button

A button with weight. It sinks under a press, stretches when you drag it, and shows by itself that it is busy.

```tsx
import { LiquidButton } from 'liquid-metal-kit';

export default function Buttons() {
  return (
    <div className="row">
      <LiquidButton size="lg">Save changes</LiquidButton>
      <LiquidButton size="lg" variant="outline">Cancel</LiquidButton>
    </div>
  );
}
```

## When to use it

- The main action of a view, as solid metal.
- Everything beside it, as an outline.
- Links that should look like buttons, with `href`.

Not for:

- One important action with its own stages. Use an [Action button](https://quantumkuba.github.io/liquid-metal-kit/docs/action-button.md).
- Several small actions side by side. Use a [Button group](https://quantumkuba.github.io/liquid-metal-kit/docs/button-group.md).
- Switching between views. Use [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidButton } from 'liquid-metal-kit';

<LiquidButton size="lg" onClick={() => save()}>Save</LiquidButton>
<LiquidButton variant="outline" href="/docs">Read the docs</LiquidButton>
<LiquidButton variant="outline" aria-label="Share" icon={<ShareIcon />} />
```

## Motion

Press it and the metal sinks about 3 px. Hold and drag, and it stretches after the pointer, then swings back when you let go. Set `pull={false}` to keep it still under a drag. Each movement is a spring, so a second press picks up where the first one was.

## Waiting

Return a promise from `onClick`. A bead of metal runs round the button and further presses are ignored until the promise settles.

```tsx
import { LiquidButton } from 'liquid-metal-kit';

const save = () => new Promise((done) => setTimeout(done, 2400));

export default function Busy() {
  return <LiquidButton size="lg" onClick={save}>Save changes</LiquidButton>;
}
```

## Sizes and icons

`sm` is 32 px high, `md` 40, `lg` 48 and `xl` 64. Leave out the text and the button becomes a square for its icon.

```tsx
import { LiquidButton } from 'liquid-metal-kit';

const share = <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 10V2M5 5l3-3 3 3M3 9v4h10V9" /></svg>;

export default function Sizes() {
  return (
    <div className="row">
      <LiquidButton size="sm">Small</LiquidButton>
      <LiquidButton>Medium</LiquidButton>
      <LiquidButton size="lg" icon={share}>Share</LiquidButton>
      <LiquidButton size="lg" variant="outline" icon={share} aria-label="Share" />
      <LiquidButton size="xl" radius={32}>Extra large</LiquidButton>
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `onClick` | `(e: React.MouseEvent<HTMLElement>) => unknown` |  | Return a promise and the button shows it is busy, and ignores presses, until it settles. |
| `variant` | `'solid' \| 'outline'` | `'solid'` | `solid` metal, or a metal `outline`. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size of the part. |
| `radius` | `number` | `10` | Corner radius, CSS px. |
| `icon` | `ReactNode` |  | An icon beside the label. |
| `iconPosition` | `'start' \| 'end'` | `'end'` | Side of the label the icon is on. |
| `pull` | `boolean` | `true` | Hold and drag: the metal stretches after the pointer and swings back. |
| `href` | `string` |  | Renders a link instead. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidButton` also passes on every other attribute of a `<button>`.

## Accessibility

- It is a real `button`, or a real link when you pass `href`.
- While it waits it is marked `aria-busy`.
- An icon alone says nothing, so give it an `aria-label`.
- A keyboard focus ring is included.
