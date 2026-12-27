# Vessel

Progress as a level. Metal rises in a vessel and slops as it comes. The number can ride on its surface.

```tsx
import { useEffect, useState } from 'react';
import { LiquidButton, LiquidSwitch, LiquidVessel } from 'liquid-metal-kit';

export default function Upload() {
  const [done, setDone] = useState(0.35), [running, setRunning] = useState(false), [number, setNumber] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setDone((d) => { if (d >= 1) setRunning(false); return Math.min(1, d + 0.03 + Math.random() * 0.05); }), 420);
    return () => clearInterval(t);
  }, [running]);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <LiquidVessel label="Upload" value={done} size={156} showValue={number} />
      <div className="row">
        <LiquidButton size="sm" variant="outline" onClick={() => setDone(Math.min(1, done + 0.2))}>Add 20%</LiquidButton>
        <LiquidButton size="sm" variant="outline" onClick={() => { if (done >= 1) setDone(0); setRunning(!running); }}>{running ? 'Pause' : done >= 1 ? 'Start again' : 'Run to the end'}</LiquidButton>
        <label className="row" style={{ gap: 10 }}><LiquidSwitch label="Show the number" checked={number} onChange={setNumber} size={22} /><span className="soft">Show the number</span></label>
      </div>
    </div>
  );
}
```

## When to use it

- Progress that is the main thing on the screen: an upload, an install, a goal.
- A level that stays, such as storage used or water drunk.

Not for:

- A small sign of progress beside other things. Use [Progress](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md) or a [Bar](https://quantumkuba.github.io/liquid-metal-kit/docs/bar.md).
- A wait with no total. Use a [Loader](https://quantumkuba.github.io/liquid-metal-kit/docs/loader.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidVessel } from 'liquid-metal-kit';

<LiquidVessel label="Upload" value={done / total} />
<LiquidVessel label="Water today" value={done / total} material="gold">{done} of {total}</LiquidVessel>
```

## Motion

Each step up lets a drop fall into the vessel. It lands, the level jumps, and the push runs out as slop across the surface. At 100% the surface goes calm.

## The number

By itself the vessel shows only the level. With `showValue` the percentage sits on a float of frosted glass that rides on the surface and tips with the slop. The glass blurs and darkens what is under it, so the number reads the same over bright metal, dark metal or any effect. The switch above turns it on and off.

## Fill it with anything

`material` takes a metal, a mix of your own, or one of the effects in any preset.

```tsx
import { useState } from 'react';
import { gemSmoke, heatmap, LiquidSlider, LiquidVessel, liquidMetal, molten } from 'liquid-metal-kit';

const LOOKS = [
  ['Gem smoke, opal', gemSmoke({ preset: 'opal' })], ['Gem smoke, fire', gemSmoke({ preset: 'fire' })],
  ['Heatmap, infra', heatmap({ preset: 'infra' })], ['Heatmap, aurora', heatmap({ preset: 'aurora' })],
  ['Molten, oil', molten({ preset: 'oil' })], ['Molten, stripes', molten({ preset: 'stripes' })],
  ['Ember', liquidMetal({ metal: 'gold', accent: ['#ff4d1c', '#ffb224'], accentAmount: 0.75 })], ['Ocean', liquidMetal({ metal: 'graphite', accent: ['#12c8ff', '#2453ff'], accentAmount: 0.8 })],
] as const;

// Fill it with anything the kit can pour: the three effects in their presets, or a metal mixed with colours of your own.
export default function Filled() {
  const [at, setAt] = useState(62);
  return (
    <div className="col" style={{ alignItems: 'center', width: '100%' }}>
      <div className="row" style={{ gap: 20 }}>
        {LOOKS.map(([name, look]) => (
          <div key={name} className="col" style={{ alignItems: 'center', gap: 8 }}>
            <LiquidVessel label={name} value={at / 100} size={104} material={look} />
            <span className="soft" style={{ fontSize: 13 }}>{name}</span>
          </div>
        ))}
      </div>
      <LiquidSlider label="Filled" value={at} onChange={setAt} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
```

## Any shape

`radius` squares it off, and `style` makes it a tube or cuts it to any outline with `clip-path`.

```tsx
import { useState } from 'react';
import { LiquidSlider, LiquidVessel } from 'liquid-metal-kit';

const DROP = 'path("M60 4 C74 34 108 58 108 86 A48 48 0 0 1 12 86 C12 58 46 34 60 4 Z")';
const SHIELD = 'path("M60 6 L110 24 V62 C110 92 88 110 60 116 C32 110 10 92 10 62 V24 Z")';

// Round, squared, a tube, or any outline of your own through `clip-path`.
export default function Shapes() {
  const [at, setAt] = useState(58);
  return (
    <div className="col" style={{ alignItems: 'center', width: '100%' }}>
      <div className="row" style={{ gap: 30, alignItems: 'flex-end' }}>
        <LiquidVessel label="Storage" value={at / 100} size={112} material="gold" />
        <LiquidVessel label="Storage" value={at / 100} size={112} radius={26} material="chromatic" />
        <LiquidVessel label="Storage" value={at / 100} size={120} radius={0} style={{ clipPath: DROP }} />
        <LiquidVessel label="Storage" value={at / 100} size={120} radius={0} material="graphite" style={{ clipPath: SHIELD }} />
        <LiquidVessel label="Storage" value={at / 100} radius={15} style={{ width: 30, height: 132 }} />
      </div>
      <LiquidSlider label="Filled" value={at} onChange={setAt} style={{ width: 'min(320px, 100%)' }} />
    </div>
  );
}
```

## Your own words

Children go on the float in place of the percentage, and show whether or not `showValue` is set. `float={false}` keeps it in the middle, and `track` colours the empty part.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidVessel } from 'liquid-metal-kit';

const GOAL = 8;

// Your own words on the float, a float that stays in the middle, and a track in a colour of yours.
export default function Glasses() {
  const [had, setHad] = useState(3);
  return (
    <div className="col" style={{ alignItems: 'center' }}>
      <div className="row" style={{ gap: 32 }}>
        <LiquidVessel label="Water today" value={had / GOAL} size={136}>{had} of {GOAL}</LiquidVessel>
        <LiquidVessel label="Water today" value={had / GOAL} size={136} radius={30} float={false} material="chromatic" track="rgba(91,108,255,.22)">
          <b style={{ fontSize: 26 }}>{had}</b>
        </LiquidVessel>
      </div>
      <div className="row">
        <LiquidButton size="sm" variant="outline" disabled={had <= 0} onClick={() => setHad(had - 1)}>One fewer</LiquidButton>
        <LiquidButton size="sm" variant="outline" disabled={had >= GOAL} onClick={() => setHad(had + 1)}>Drink a glass</LiquidButton>
      </div>
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `number` |  | 0..1 |
| `label` (required) | `string` |  | Accessible name. |
| `size` | `number` | `112` | Width and height, CSS px. |
| `radius` | `number` |  | Corner radius, CSS px. Left out, it is round. |
| `showValue` | `boolean` | `false` | Shows the percentage, on a float of frosted glass that is readable over any metal. Off unless you ask for it. |
| `float` | `boolean` | `true` | The float rides on the surface of the metal. With false it stays in the middle. |
| `children` | `ReactNode` |  | Shown on the float in place of the percentage. |
| `track` | `string` | `'rgba(128,132,140,.2)'` | Colour of the unfilled track. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidVessel` also passes on every other attribute of a `<div>`.

## Accessibility

- It is a `progressbar` named by `label`, with the value from 0 to 100.
- The percentage on the float is hidden from screen readers, which have the value already. Words of your own on it are read.
- With reduced motion the level jumps to its value and the float holds still.
