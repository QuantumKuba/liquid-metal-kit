# Digits

A number in one piece of metal, with smooth round numerals. When it changes, its metal becomes the new number, in one of six ways.

```tsx
import { useEffect, useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

export default function Percent() {
  const [done, setDone] = useState(0.42), [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setDone((d) => { if (d >= 1) setRunning(false); return Math.min(1, d + 0.04 + Math.random() * 0.07); }), 800);
    return () => clearInterval(t);
  }, [running]);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 28 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} size={104} />
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(done >= 1 ? 0 : Math.min(1, done + 0.17))}>{done >= 1 ? 'Empty it' : 'Add 17%'}</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => { if (done >= 1) setDone(0); setRunning(!running); }}>{running ? 'Pause' : done >= 1 ? 'Start again' : 'Run to the end'}</LiquidButton>
      </div>
    </div>
  );
}
```

## When to use it

- A percentage that is the loader: one large number and nothing else.
- A figure that is the point of the page, such as a price, a score, a total or a clock.

Not for:

- Numbers in running text or tables. Use a [Counter](https://quantumkuba.github.io/liquid-metal-kit/docs/counter.md).
- Words. It is made for numerals and the signs that go with them.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidDigits } from 'liquid-metal-kit';

<LiquidDigits value={done / total} format={{ style: 'percent' }} places={4} size={64} />
```

## Motion

A number is one piece of metal: round numerals, each bent from a single tube.

When the value changes, the new number is poured in from the top, unless you pick [another way](#ways-to-change). A front runs down through the piece: above it the metal already has its new shape, below it still the old one, and at the front itself the two run together in a swell. Numerals that stay the same only bulge for a moment as the front passes through them.

Each numeral is shaped once and kept. A change only sets shapes it already has side by side, so nothing is measured or read back while the page is running.

## Ways to change

`change` picks how one number becomes the next. Only the numerals that differ move, except in a melt, which takes the whole number along.

- `pour`: the new number runs down through the old one.
- `bead`: each numeral draws itself together into a drop, and the next one runs out of it.
- `whirl`: each numeral is stirred into a whirlpool and unwinds as the next.
- `melt`: the number sinks into a pool and the new one rises from it.
- `burst`: the metal flies apart in drops, which gather as the new number.
- `spikes`: each numeral draws into a ball that bristles like ferrofluid, then settles.

```tsx
import { useEffect, useState } from 'react';
import { LiquidDigits, LiquidTabs, type LiquidDigitsChange } from 'liquid-metal-kit';

const WAYS = [
  { value: 'pour', label: 'Pour' }, { value: 'bead', label: 'Bead' }, { value: 'whirl', label: 'Whirl' },
  { value: 'melt', label: 'Melt' }, { value: 'burst', label: 'Burst' }, { value: 'spikes', label: 'Spikes' },
] as const satisfies ReadonlyArray<{ value: LiquidDigitsChange; label: string }>;

// One number, six ways to become the next.
export default function Changes() {
  const [way, setWay] = useState<LiquidDigitsChange>('burst'), [n, setN] = useState(2048);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v * 7 + 1361) % 9000 + 1000), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 56 }}>
      <LiquidDigits value={n} format={{ useGrouping: false }} change={way} size={112} />
      <LiquidTabs label="How the number changes" value={way} onChange={setWay} options={WAYS} />
    </div>
  );
}
```

The first three are quiet enough for a loader. Keep the other three for a number that is an event: a final score, a total, a record. A change that is still running when the next value comes is finished first, only faster.

## Keeping its width

All numerals are equally wide, so a number stays where it is while it counts. With `places` it also takes at least that many places, and a loader holds its width from 0% to 100%. Without it, the box glides to its new width when the number gains or loses one, and whatever stands beside it moves along.

Where there is no room for the whole number at its `size`, such as on a phone, it is drawn smaller and never cut off.

```tsx
import { useEffect, useState } from 'react';
import { LiquidBar, LiquidDigits } from 'liquid-metal-kit';

// The number and a bar together, counting by themselves. `places` holds the width from 0% to 100%, and the number ends where the bar does.
export default function Loading() {
  const [done, setDone] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDone((d) => (d >= 1 ? 0 : Math.min(1, d + 0.01 + Math.random() * 0.08))), 800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="col" style={{ width: 'min(300px, 100%)', gap: 16 }}>
      <LiquidDigits value={done} format={{ style: 'percent' }} places={4} size={48} style={{ alignSelf: 'flex-end' }} />
      <LiquidBar label="Loading" value={done} />
    </div>
  );
}
```

## The numerals

The kit draws its own round numerals. With `font` it takes them from any font the page has loaded, in any weight.

```tsx
import { LiquidDigits } from 'liquid-metal-kit';

const all = { useGrouping: false };

// The kit's own round numerals, and the same number set in a font of yours.
export default function Shapes() {
  return (
    <div className="col" style={{ alignItems: 'center', gap: 30 }}>
      <LiquidDigits value={1234567890} format={all} size={64} />
      <LiquidDigits value={1234567890} format={all} size={64} font="900 ui-rounded, system-ui" material="gold" />
      <LiquidDigits value={1234567890} format={all} size={64} font="200 Helvetica Neue, Arial, sans-serif" material="chromatic" />
    </div>
  );
}
```

## Any number

`format` takes the options of `Intl.NumberFormat`: money, separators, a fixed number of places.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidDigits } from 'liquid-metal-kit';

// Any number `Intl.NumberFormat` can write. A price, a count with its separator, and two places that always show.
export default function Kinds() {
  const [n, setN] = useState(1);
  return (
    <div className="col" style={{ alignItems: 'center', gap: 26 }}>
      <div className="row" style={{ gap: 48, alignItems: 'flex-end' }}>
        <LiquidDigits value={48 * n} format={{ style: 'currency', currency: 'USD' }} size={52} material="gold" />
        <LiquidDigits value={1280 * n * n} size={52} material="chromatic" />
        <LiquidDigits value={(n * 7) % 60} format={{ minimumIntegerDigits: 2 }} size={52} material="graphite" />
      </div>
      <div className="row">
        <LiquidButton size="sm" variant="outline" disabled={n <= 1} onClick={() => setN(n - 1)}>One fewer</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => setN(n + 1)}>One more</LiquidButton>
      </div>
    </div>
  );
}
```

## In an effect

`material` takes a metal, a mix of your own, or one of the effects.

```tsx
import { useEffect, useState } from 'react';
import { gemSmoke, heatmap, LiquidDigits, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

// The same count in the three effects.
export default function Worn() {
  const [n, setN] = useState(27);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= 99 ? 10 : v + 9)), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="row" style={{ gap: 44 }}>
      <LiquidDigits value={n} size={84} material={smoke} />
      <LiquidDigits value={n} size={84} material={heat} />
      <LiquidDigits value={n} size={84} material={oil} />
    </div>
  );
}
```

## A clock

Several can stand side by side.

```tsx
import { useEffect, useState } from 'react';
import { LiquidDigits } from 'liquid-metal-kit';

// A clock: three numbers side by side. Each second a front runs down through the seconds.
export default function Clock() {
  // No time until it is on the page: the page is built ahead, at another second.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const two = { minimumIntegerDigits: 2 };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }} role="timer" aria-label="The time">
      <LiquidDigits value={now?.getHours() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getMinutes() ?? 0} format={two} size={72} />
      <b style={{ flex: 'none', fontSize: 44, lineHeight: 1, color: 'var(--soft)' }} aria-hidden="true">:</b>
      <LiquidDigits value={now?.getSeconds() ?? 0} format={two} size={72} material="gold" />
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | The current value. |
| `format` | `Intl.NumberFormatOptions` |  | How the number is written, as options of `Intl.NumberFormat`. |
| `locales` | `Intl.LocalesArgument` | `'en-US'` | Language the number is written in. |
| `size` | `number` | `72` | Height of the numerals, CSS px. Where there is no room for the whole number it is drawn smaller. |
| `places` | `number` | `0` | Fewest places it takes up. A loader with 4 keeps its width from 0% to 100%. |
| `change` | `'pour' \| 'bead' \| 'whirl' \| 'melt' \| 'burst' \| 'spikes'` | `'pour'` | How one number becomes the next. |
| `font` | `string` |  | Numerals from a font of yours, as in CSS and without a size, such as `900 ui-rounded`. Left out, it draws its own round ones. |
| `flowing` | `boolean` | `true` | Whether the metal flows or rests. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidDigits` also passes on every other attribute of a `<span>`.

## Accessibility

- Screen readers get the number as text. The metal is hidden from them.
- With reduced motion the new number is there at once.
- Without WebGL2 the number is set in still metal.
