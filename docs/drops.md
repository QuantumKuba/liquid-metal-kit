# Drops

Loose metal that wanders, joins and splits, for empty and waiting moments.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidDrops } from 'liquid-metal-kit';

export default function Waiting() {
  const [active, setActive] = useState(true);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidDrops active={active} style={{ width: '100%', height: 220 }} />
      <LiquidButton size="sm" variant="outline" onClick={() => setActive(!active)}>{active ? 'Gather them' : 'Let them roam'}</LiquidButton>
    </div>
  );
}
```

## When to use it

- An empty page, before there is anything to show.
- A long wait, where a ring would feel small.

Not for:

- Waiting inside a button or a field. They show it themselves.
- A background behind text. The drops pass under the words and make them hard to read.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidDrops } from 'liquid-metal-kit';

<LiquidDrops active={busy} style={{ height: 200 }} />
```

## Motion

The drops circle each other, join when they touch and pull apart again. They follow the pointer, and a press scatters them. With `active={false}` they gather into one drop that comes to rest.

## A magnet

The pointer is a magnet for the drops. `magnet="pull"` draws them to it, which is how they come. `magnet="push"` drives them off, so they crowd away from wherever the pointer goes.

```tsx
import { useState } from 'react';
import { LiquidDrops, LiquidTabs } from 'liquid-metal-kit';

const POLES = [{ value: 'pull', label: 'Pull' }, { value: 'push', label: 'Push' }] as const;

// The pointer is a magnet. One pole draws the drops in, the other drives them off.
export default function Poles() {
  const [pole, setPole] = useState<'pull' | 'push'>('push');
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidDrops magnet={pole} count={8} style={{ width: '100%', height: 240 }} />
      <LiquidTabs label="Pole" options={POLES} value={pole} onChange={setPole} />
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `count` | `number` | `6` | Number of drops, 1..9. |
| `active` | `boolean` | `true` | true keeps them roaming; false gathers them into one drop that rests. |
| `interactive` | `boolean` | `true` | Drops answer the pointer and scatter on press. |
| `magnet` | `'pull' \| 'push'` | `'pull'` | The pointer as a magnet: `pull` draws the drops to it, `push` drives them off. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidDrops` also passes on every other attribute of a `<div>`.

It needs a height.

## Accessibility

- The drops are decoration and hidden from screen readers. Say in words what is being waited for.
