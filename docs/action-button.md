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

The arrow sits a few pixels away and leans out when you come near. On a press it runs into the button and the two become one body. The button draws in to fit its new label, which arrives letter by letter out of a blur, and a bead sets off round the rim from the place the drop went in. When the work succeeds the whole piece swells once and a check draws itself. After `resetAfter` the drop splits off again.

## Split it off yourself

With `resetAfter={0}` the two stay joined after a success. Change `resetKey` and the drop springs out again, ready for the next press.

```tsx
import { useState } from 'react';
import { LiquidActionButton, LiquidButton } from 'liquid-metal-kit';

const pay = () => new Promise((done) => setTimeout(done, 1400));

// The price and the button side by side. `resetKey` splits the drop off again for the next order.
export default function Pay() {
  const [order, setOrder] = useState(0), [paid, setPaid] = useState(false);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 20 }}>
      <b style={{ fontSize: 40, letterSpacing: '-.02em' }}>{paid ? 'Paid' : '$48.00'}</b>
      <LiquidActionButton resetKey={order} resetAfter={0} material="gold" pendingLabel="Paying" successLabel="Paid" onAction={() => pay().then(() => setPaid(true))}>
        Pay now
      </LiquidActionButton>
      {paid
        ? <LiquidButton size="sm" variant="outline" onClick={() => { setPaid(false); setOrder(order + 1); }}>Back to the order</LiquidButton>
        : <span className="soft">Two tickets, Friday at 20:00</span>}
    </div>
  );
}
```

## Sizes and icons

`icon` replaces the arrow in the drop.

```tsx
import { LiquidActionButton } from 'liquid-metal-kit';

const wait = () => new Promise((done) => setTimeout(done, 1200));
const up = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M4 7l4-4 4 4" /></svg>;

// Three sizes, three metals, and a drop with an icon of its own.
export default function Sizes() {
  return (
    <div className="row" style={{ gap: 28 }}>
      <LiquidActionButton size="md" material="graphite" onAction={wait} pendingLabel="Sending" successLabel="Sent">Send</LiquidActionButton>
      <LiquidActionButton size="lg" icon={up} onAction={wait} pendingLabel="Uploading" successLabel="Uploaded">Upload</LiquidActionButton>
      <LiquidActionButton size="xl" material="chromatic" onAction={wait} pendingLabel="Launching" successLabel="Launched">Launch</LiquidActionButton>
    </div>
  );
}
```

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
