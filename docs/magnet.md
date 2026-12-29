# Magnet

What it holds leans towards the pointer as the pointer comes near, and swings back when it leaves.

```tsx
import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

export default function Near() {
  return (
    <div className="row" style={{ gap: 40 }}>
      <LiquidMagnet><LiquidButton size="lg">Come closer</LiquidButton></LiquidMagnet>
      <LiquidMagnet pole="push"><LiquidButton size="lg" variant="outline">Keep away</LiquidButton></LiquidMagnet>
    </div>
  );
}
```

## When to use it

- The main action of a page, so that it meets the pointer halfway.
- Small round controls in a row, such as a dock.

Not for:

- Text fields, or anything people aim at precisely. A target that moves is harder to hit.
- Rows of a list or a table.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidMagnet, LiquidButton } from 'liquid-metal-kit';

<LiquidMagnet><LiquidButton onClick={share}>Share</LiquidButton></LiquidMagnet>
```

## Motion

The pull begins `reach` pixels from the edge and is strongest at the edge itself. The element moves at most `pull` pixels, on a spring, so it overshoots a little and settles. With `pole="push"` it backs away instead.

On a touch screen it answers a finger held on it or beside it, within the same `reach`. A finger that sets off sideways or slowly moves the magnet, and a flick up or down still scrolls the page.

It moves a wrapper and not the element's box, so nothing around it shifts. It uses no WebGL and works on any element.

## How far and how hard

```tsx
import { LiquidMagnet, LiquidMark } from 'liquid-metal-kit';

const STAR = 'M12 1l3.2 7.4 8 .7-6.1 5.3 1.9 7.9L12 18.1 5 22.300l1.900-7.900L.8 9.100l8-.700z';

// The further it reaches and the harder it pulls, the earlier and the further each one comes.
export default function Strength() {
  return (
    <div className="row" style={{ gap: 56 }}>
      {[[50, 6], [90, 16], [150, 34]].map(([reach, pull]) => (
        <div key={reach} className="col" style={{ alignItems: 'center', gap: 10 }}>
          <LiquidMagnet reach={reach} pull={pull}><LiquidMark path={STAR} viewBox={[24, 24]} size={56} label={`Star that moves ${pull} pixels`} /></LiquidMagnet>
          <span className="soft" style={{ fontSize: 13 }}>{pull}px from {reach}px</span>
        </div>
      ))}
    </div>
  );
}
```

## A row of them

```tsx
import { LiquidButton, LiquidMagnet } from 'liquid-metal-kit';

const icon = (d: string) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const ACTIONS = [['Home', 'M3 8l6-5 6 5v7H3z'], ['Search', 'M8 13A5 5 0 1 0 8 3a5 5 0 0 0 0 10zM12 12l3.500 3.500'], ['Add', 'M9 4v10M4 9h10'], ['Alerts', 'M4 13V8a5 5 0 0 1 10 0v5zM7.500 16h3'], ['You', 'M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.500 15.500a5.500 4.500 0 0 1 11 0z']];

// A row of round buttons: each leans out of line towards the pointer as it passes.
export default function Dock() {
  return (
    <div className="row" style={{ gap: 14 }}>
      {ACTIONS.map(([name, d]) => (
        <LiquidMagnet key={name} reach={60} pull={10}>
          <LiquidButton variant="outline" size="lg" radius={24} aria-label={name} icon={icon(d)} />
        </LiquidMagnet>
      ))}
    </div>
  );
}
```

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | What it holds. |
| `reach` | `number` | `80` | How far from its edge it starts to feel the pointer, CSS px. |
| `pull` | `number` | `14` | The most it moves, CSS px. |
| `pole` | `'pull' \| 'push'` | `'pull'` | `pull` leans towards the pointer, `push` shies away from it. |
| `disabled` | `boolean` |  | Turns it off. |

`LiquidMagnet` also passes on every other attribute of a `<span>`.

## Accessibility

- It never moves under the keyboard: focus and Tab leave it still.
- Reduced motion turns it off.
