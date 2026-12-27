# Splash

A press throws drops of metal out from under the finger. Wrap anything that is pressed.

```tsx
import { LiquidButton, LiquidSplash } from 'liquid-metal-kit';

export default function Press() {
  return (
    <LiquidSplash>
      <LiquidButton size="lg">Press me</LiquidButton>
    </LiquidSplash>
  );
}
```

## When to use it

- The one press that deserves an answer: add to cart, like, send.
- A moment that lands without a press, such as a task being ticked off. Use `splashKey`.

Not for:

- Every button on the page. Keep it for one or two.
- Something destructive. A splash reads as a small celebration.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidSplash, LiquidButton } from 'liquid-metal-kit';

<LiquidSplash><LiquidButton onClick={save}>Save</LiquidButton></LiquidSplash>
```

## Motion

The drops leave the place the press landed as one piece and tear apart as they go. They slow in the air, sink a little, and shrink away within about a second. Press again while they are flying and more join them.

## Without a press

Change `splashKey` and it splashes from its middle. Here each box splashes when it becomes checked, and `press={false}` keeps the press itself quiet.

```tsx
import { useState } from 'react';
import { LiquidCheckbox, LiquidSplash } from 'liquid-metal-kit';

const TASKS = ['Cast the mould', 'Pour the metal', 'Let it cool'];

// No press here: each box splashes from its middle when it becomes checked.
export default function Tasks() {
  const [done, setDone] = useState([true, false, false]);
  return (
    <div className="col" style={{ gap: 6 }}>
      {TASKS.map((task, i) => (
        <LiquidSplash key={task} press={false} splashKey={done[i]} count={done[i] ? 7 : 0} reach={46} drop={8} style={{ display: 'block' }}>
          <LiquidCheckbox checked={done[i]} onChange={(on) => setDone(done.map((d, k) => (k === i ? on : d)))}>{task}</LiquidCheckbox>
        </LiquidSplash>
      ))}
    </div>
  );
}
```

## Around anything

It takes any element. `count`, `reach` and `drop` set how many drops, how far they fly and how large they are.

```tsx
import { LiquidCard, LiquidSplash } from 'liquid-metal-kit';

// It wraps anything, and the drops start where the press lands. Try the corners.
export default function Anywhere() {
  return (
    <div className="row" style={{ gap: 24 }}>
      <LiquidSplash count={14} reach={110} drop={16} material="gold">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>Gold, and plenty</h3><p>Fourteen large drops.</p></LiquidCard>
      </LiquidSplash>
      <LiquidSplash count={5} reach={50} drop={7} material="chromatic">
        <LiquidCard style={{ width: 200, cursor: 'pointer' }}><h3>A few fine ones</h3><p>Five small drops.</p></LiquidCard>
      </LiquidSplash>
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What it holds. |
| `count` | `number` | `9` | Drops in one splash, 1..16. |
| `reach` | `number` | `72` | How far they fly, CSS px. |
| `drop` | `number` | `11` | Width of the largest drop, CSS px. |
| `splashKey` | `unknown` |  | Change it to splash from the middle without a press, such as when something is saved. |
| `press` | `boolean` | `true` | false: a press does nothing, and only `splashKey` splashes. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidSplash` also passes on every other attribute of a `<span>`.

## Accessibility

- The drops are decoration and hidden from screen readers. They never take a press away from what they wrap.
- With reduced motion there is no splash.
