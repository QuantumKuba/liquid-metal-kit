# Slide to confirm

Pull the drop to the end to go through with it. Let go early and the metal runs back.

```tsx
import { LiquidSlideToConfirm } from 'liquid-metal-kit';

const remove = () => new Promise((done) => setTimeout(done, 1500));

export default function Remove() {
  return (
    <LiquidSlideToConfirm onConfirm={remove} pendingLabel="Deleting" successLabel="Deleted" style={{ width: 320 }}>
      Slide to delete
    </LiquidSlideToConfirm>
  );
}
```

## When to use it

- Actions that cannot be undone, such as deleting or paying.
- A moment that should feel deliberate, such as entering an app.

Not for:

- Anything done often. It is slow on purpose. Use a [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md).
- Choosing a number. Use a [Slider](https://quantumkuba.github.io/liquid-metal-kit/docs/slider.md).
- A choice that needs explaining first. Use a [Dialog](https://quantumkuba.github.io/liquid-metal-kit/docs/dialog.md) with `alert`.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidSlideToConfirm } from 'liquid-metal-kit';

<LiquidSlideToConfirm onConfirm={() => remove()} pendingLabel="Deleting" successLabel="Deleted">
  Slide to delete everything
</LiquidSlideToConfirm>
```

## Motion

The metal fills the track behind the drop and stays joined to it by a neck that thins as you go. Past `threshold`, letting go confirms. Before it, the drop springs home and the metal follows.

## Leading somewhere

`flood` turns the page once it is confirmed. The slider on the home page of this site does it with the Sweep wave.

```tsx
<LiquidSlideToConfirm onConfirm={load} flood={{ change: () => flushSync(open), wave: 'sweep' }}>
  Slide to open
</LiquidSlideToConfirm>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` (required) | `string` |  | The instruction, also the slider's name: "Slide to delete everything". |
| `onConfirm` (required) | `() => unknown` |  | Runs once it is confirmed. Return a promise to stay busy until it settles. |
| `onConfirmError` | `(error: unknown) => void` |  | Called with the error when the action fails. |
| `pendingLabel` | `string` | `'Working'` | Shown while it works. |
| `successLabel` | `string` | `'Done'` | Shown once it is done. |
| `errorLabel` | `string` | `'That did not work. Slide again'` | Shown when it fails. |
| `threshold` | `number` | `0.9` | Share of the track after which letting go confirms. |
| `resetAfter` | `number` | `2400` | ms after a success before it opens again. 0 stays confirmed. |
| `flood` | `LiquidTurn` |  | Turn the page behind a flood of metal, or a wave, once it is confirmed. |
| `disabled` | `boolean` |  | Turns it off. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |
| `className` | `string` |  | Class of the outer element. |
| `style` | `CSSProperties` |  | Style of the outer element. |

## Accessibility

- The drop is a `slider` named after its text, so the text should say what will happen.
- Arrow keys move it in steps of a fifth. End confirms and Home goes back.
- Leaving it halfway with Tab puts it back to the start.
- Every stage is announced as its text changes.
