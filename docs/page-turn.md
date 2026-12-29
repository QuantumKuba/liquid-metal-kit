# Page turn

The whole page turns behind liquid metal, as a flood or as one of the six waves.

```tsx
import { useState } from 'react';
import { flushSync } from 'react-dom';
import { floodPage, LiquidButton, LiquidTabs, type LiquidWaveName } from 'liquid-metal-kit';

type Way = 'flood' | LiquidWaveName;
const WAYS = (['flood', 'sweep', 'tide', 'pour', 'drops'] as const).map((value) => ({ value, label: value }));

export default function Turn() {
  const [way, setWay] = useState<Way>('sweep');
  const flip = () => document.documentElement.toggleAttribute('data-light');
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidTabs label="How the page turns" options={WAYS} value={way} onChange={setWay} />
      <LiquidButton size="lg" onClick={(e) => {
        void floodPage({
          wave: way === 'flood' ? undefined : way,
          from: way === 'flood' ? e.currentTarget : undefined,
          change: () => flushSync(flip),
        });
      }}>
        Turn the page
      </LiquidButton>
    </div>
  );
}
```

## When to use it

- Entering an app, or moving between its main parts.
- Switching between light and dark.

Not for:

- Every link. Keep it for moments that matter.
- One card on a page. Use a [Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

`floodPage` takes a function that changes the page. The new page has to be there when it returns, so in React wrap the change in `flushSync`.

```tsx
import { flushSync } from 'react-dom';
import { floodPage } from 'liquid-metal-kit';

export async function open(button: HTMLElement, show: () => void) {
  await floodPage({ from: button, change: () => flushSync(show) });
}
```

`change` runs exactly once, also where nothing can play. The promise settles when the metal has left the screen.

## With a wave

Name one of the waves of [Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md). It starts from its usual side unless you say otherwise. The way into these docs from the home page is this, with `sweep`.

```tsx
await floodPage({ wave: 'sweep', change: () => flushSync(show) });
```

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `change` | required | Turns the page. |
| `from` | `'top'` | A side, an element or a point the metal starts from. |
| `wave` | | One of the six waves, or a wave of your own. |
| `work` | | A promise to wait for first. The page leans in meanwhile. |
| `material` | `'silver'` | The metal. |
| `duration` | `1500` | Milliseconds for the crossing. Each wave has its own usual length. |

## A quick first turn

The first turn of a visit has to build what it draws with, and on a phone that can hold it up for a moment. `prepareFlood` does it ahead of time. Call it once the page has settled, with the `wave` and the `material` the turn will have.

```tsx
import { prepareFlood } from 'liquid-metal-kit';

useEffect(() => {
  const later = setTimeout(() => prepareFlood({ wave: 'sweep' }), 1200);
  return () => clearTimeout(later);
}, []);
```

## Bending without turning

`ripplePage` sends a crest over the page and changes nothing. It is what a [Toast](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md) does as it arrives.

```tsx
import { ripplePage } from 'liquid-metal-kit';

ripplePage({ x: 200, y: 80 });
ripplePage({ x: 200, y: 80 }, { metal: 0 }); // bends and blurs, without metal
```

## What it cannot see

What bends is a picture of the page. Images from other sites that do not allow it, and `::before` and `::after`, are missing from that picture. They can vanish for a moment as the metal passes.

## Accessibility

- With reduced motion the page changes at once.
- It does not move focus. After a turn, put focus on the heading of the new page.
