# Action button

One async action with its stages. The arrow floats beside it as a drop of its own, and melts in when pressed.

```tsx
import { LiquidActionButton } from 'liquid-metal-kit';

const publish = () => new Promise((done) => setTimeout(done, 1800));

export default function Publish() {
  return (
    <LiquidActionButton onAction={publish} pendingLabel="Publishing" successLabel="Published">
      Publish page
    </LiquidActionButton>
  );
}
```

## When to use it

- The one action a page is there for, such as publish, pay or send.
- An action that opens the next page once it is done.

Not for:

- Everyday buttons. Use a [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md).
- Something that cannot be undone. Use [Slide to confirm](https://quantumkuba.github.io/liquid-metal-kit/docs/slide-to-confirm.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidActionButton } from 'liquid-metal-kit';

<LiquidActionButton onAction={() => save()} pendingLabel="Saving" successLabel="Saved" errorLabel="Try again">
  Save changes
</LiquidActionButton>
```

## Motion

The arrow sits a few pixels away and leans out when you come near. On a press it runs into the button and the two become one body, with a bead circling while the work runs. When it succeeds the whole piece swells once, and after `resetAfter` the drop splits off again.

## When it fails

If the promise rejects, the button shows `errorLabel` and can be pressed again. The error goes to `onActionError`.

```tsx
import { LiquidActionButton } from 'liquid-metal-kit';

async function connect() {
  await new Promise((done) => setTimeout(done, 1200));
  throw new Error('No connection');
}

export default function Failing() {
  return (
    <LiquidActionButton onAction={connect} onActionError={() => {}} pendingLabel="Connecting" errorLabel="Try again">
      Connect
    </LiquidActionButton>
  );
}
```

## Turning the page

Give it `flood` and the page turns once the action has succeeded. Add a `wave` to choose how. [Page turn](https://quantumkuba.github.io/liquid-metal-kit/docs/page-turn.md) explains `change`.

```tsx
<LiquidActionButton onAction={load} flood={{ change: () => flushSync(showResults), wave: 'sweep' }}>
  See the results
</LiquidActionButton>
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What it holds. |
| `onAction` (required) | `() => unknown` |  | Runs on press. Return a promise to stay busy until it settles. |
| `onActionError` | `(error: unknown) => void` |  | Called with the error when the action fails. |
| `pendingLabel` | `ReactNode` |  | Shown while it works. |
| `successLabel` | `ReactNode` |  | Shown once it is done. |
| `errorLabel` | `ReactNode` |  | Shown when it fails. |
| `resetAfter` | `number` | `2200` | ms after a success before the drop splits off again. 0 stays done. |
| `resetKey` | `unknown` |  | Change it to return to the start. |
| `icon` | `ReactNode` |  | An icon beside the label. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'lg'` | Size of the part. |
| `flood` | `LiquidTurn` |  | Turn the page behind a flood of metal once the action succeeds. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidActionButton` also passes on every other attribute of a `<button>`.

## Accessibility

- Each stage is announced as its label changes.
- While it works it is marked `aria-busy`, and more presses do nothing.
- The arrow is decoration and hidden from screen readers.
