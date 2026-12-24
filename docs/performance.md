# Performance

What the kit costs, and the two settings that lower it.

## What it does for you

- All parts share one WebGL2 context, so a page can hold many of them.
- A part that has settled asks for no frames.
- Large surfaces, such as waves and page turns, are drawn a little coarser on big screens. What they show is blurred anyway.

## Settings

Call `setLiquidConfig` once, before or after the parts appear.

```tsx
import { setLiquidConfig } from 'liquid-metal-kit';

setLiquidConfig({ maxFlowing: 2 }); // the rest hold still until they are used
setLiquidConfig({ maxDpr: 2 });     // draw a little coarser on very sharp screens
```

| Setting | Default | What it does |
| --- | --- | --- |
| `maxFlowing` | no limit | How many parts may flow at once. The others hold still, and still answer to touch. |
| `maxDpr` | 3 | The sharpest it draws, in device pixels for each CSS pixel. |

## Let it rest

`flowing={false}` on a [Ring](https://quantumkuba.github.io/liquid-metal-kit/docs/ring.md) or a [Mark](https://quantumkuba.github.io/liquid-metal-kit/docs/mark.md), and `active={false}` on [Drops](https://quantumkuba.github.io/liquid-metal-kit/docs/drops.md), bring the metal to rest over about a second. After that it costs nothing. Tie it to something real, such as a request that is still running.

## Toasts on a busy page

A toast bends a picture of the whole page. Where toasts are frequent, pass `ripple={false}` to [LiquidToaster](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md).
