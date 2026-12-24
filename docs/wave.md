# Wave

Two views in one place, and liquid metal that carries one into the other.

```tsx
import { useState } from 'react';
import { LIQUID_WAVES, LiquidButton, LiquidTabs, LiquidWave, type LiquidWaveName } from 'liquid-metal-kit';

const WAVES = (Object.keys(LIQUID_WAVES) as LiquidWaveName[]).map((value) => ({ value, label: value }));

export default function Views() {
  const [wave, setWave] = useState<LiquidWaveName>('sweep');
  const [open, setOpen] = useState(false);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave={wave} open={open} style={{ width: '100%', height: 320, borderRadius: 16 }}
        next={(
          <div className="view dusk">
            <h3>Order placed</h3>
            <p>It leaves the workshop tomorrow.</p>
            <LiquidButton onClick={() => setOpen(false)}>Go back</LiquidButton>
          </div>
        )}>
        <div className="view">
          <h3>One silver ring</h3>
          <p>Cast by hand in Kraków.</p>
          <LiquidButton onClick={() => setOpen(true)}>Place order</LiquidButton>
        </div>
      </LiquidWave>
      <LiquidTabs label="Wave" options={WAVES} value={wave} onChange={(w) => { setWave(w); setOpen(!open); }} />
    </div>
  );
}
```

## When to use it

- A card that turns into its answer, such as an order that becomes a receipt.
- Steps of a flow that stay in the same frame.

Not for:

- Changing the whole page. Use a [Page turn](https://quantumkuba.github.io/liquid-metal-kit/docs/page-turn.md).
- Views people switch between all day. Even a good wave gets long.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidWave } from 'liquid-metal-kit';

<LiquidWave wave="tide" open={open} style={{ height: 420, borderRadius: 20 }}
  next={<Answer onBack={() => setOpen(false)} />}>
  <Question onAsk={() => setOpen(true)} />
</LiquidWave>
```

## The six waves

| Wave | What it does |
| --- | --- |
| `tide` | A heavy swell rises from below, throws drops ahead and drains away. |
| `pour` | Metal runs over the edge. Fingers stretch, and beads pinch off and fall. |
| `sweep` | A smooth blade glides across and leaves ribbons that snap into beads. |
| `crown` | A drop lands where you press and bursts into a crown. |
| `drops` | Beads gather, join, and open like lenses onto the next view. |
| `flood` | A rope of metal runs out from where you press. |

`from` changes where it starts: a side, `press`, or a point.

## Motion

The view leans in first. Then the metal crosses it, bending and blurring what it passes, and leaves some of itself on the edges for a moment. Change `open` on the way and the wave turns round where it is.

## Over one view

Leave out `next` and the wave passes over the view and changes nothing. A ref gives you `pulse()` to send one.

```tsx
import { useRef } from 'react';
import { LiquidButton, LiquidWave, type LiquidWaveHandle } from 'liquid-metal-kit';

export default function Follow() {
  const wave = useRef<LiquidWaveHandle>(null);
  return (
    <LiquidWave ref={wave} wave="crown" from="press" style={{ width: 'min(420px, 100%)', height: 220, borderRadius: 16 }}>
      <div className="view">
        <h3>Weekly letter</h3>
        <p>One idea about materials, every Friday.</p>
        <LiquidButton onClick={() => wave.current?.pulse()}>Follow</LiquidButton>
      </div>
    </LiquidWave>
  );
}
```

## By hand

`scrub` holds the wave at a point from 0 to 1, so a drag or a scroll can drive it.

```tsx
import { useState } from 'react';
import { LiquidSlider, LiquidWave } from 'liquid-metal-kit';

export default function Scrubbed() {
  const [at, setAt] = useState(45);
  return (
    <div className="col" style={{ width: '100%', alignItems: 'center' }}>
      <LiquidWave wave="tide" scrub={at / 100} style={{ width: '100%', height: 260, borderRadius: 16 }}
        next={<div className="view dusk"><h3>High tide</h3></div>}>
        <div className="view"><h3>Low tide</h3></div>
      </LiquidWave>
      <LiquidSlider label="Tide" value={at} onChange={setAt} style={{ width: 260 }} />
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | The first view. |
| `next` | `ReactNode` |  | The view the wave leaves behind. Leave it out and the wave just passes over `children` each time `open` changes. |
| `open` | `boolean` | `false` | Which view shows. Change it at any time: a running wave turns round where it is. |
| `wave` | `'tide' \| 'pour' \| 'sweep' \| 'crown' \| 'drops' \| 'flood' \| WaveKind` | `'tide'` | How the metal moves: one of the six, or a kind of your own. |
| `from` | `WaveFrom` |  | Where it starts: an edge, a point in the view, or `press`, the last press inside it. Each wave has its own usual start. |
| `duration` | `number` |  | ms for the whole run. |
| `metal` | `number` |  | Multiplies the metal's thickness. 0 only bends and blurs. |
| `rim` | `number` |  | Multiplies the metal the wave leaves on the edges for a while. |
| `scrub` | `number` |  | Hold the wave at 0..1 instead of playing it, for a drag or a scroll. |
| `onFinish` | `(open: boolean) => void` |  | Called when the wave has left the view. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidWave` also passes on every other attribute of a `<div>`.

Give both views a background of their own, and the whole thing a height.

## Accessibility

- The hidden view is out of reach for the keyboard and for screen readers.
- If focus was inside the view that left, it moves into the new one.
- With reduced motion the views fade instead.
