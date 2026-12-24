---
title: Slide to confirm
component: LiquidSlideToConfirm
description: Pull the drop to the end to go through with it. Let go early and the metal runs back.
also: swipe, slide to unlock, delete, confirm
---
::preview slide-to-confirm

:::use
- Actions that cannot be undone, such as deleting or paying.
- A moment that should feel deliberate, such as entering an app.
:::not
- Anything done often. It is slow on purpose. Use a [Button](button).
- Choosing a number. Use a [Slider](slider).
- A choice that needs explaining first. Use a [Dialog](dialog) with `alert`.
:::end

::install
::usage LiquidSlideToConfirm

## Motion

The metal fills the track behind the drop and stays joined to it by a neck that thins as you go. Past `threshold`, letting go confirms. Before it, the drop springs home and the metal follows.

## Leading somewhere

`flood` turns the page once it is confirmed. The slider on the home page of this site does it with the Sweep wave.

```tsx
<LiquidSlideToConfirm onConfirm={load} flood={{ change: () => flushSync(open), wave: 'sweep' }}>
  Slide to open
</LiquidSlideToConfirm>
```

::props LiquidSlideToConfirm

## Accessibility

- The drop is a `slider` named after its text, so the text should say what will happen.
- Arrow keys move it in steps of a fifth. End confirms and Home goes back.
- Leaving it halfway with Tab puts it back to the start.
- Every stage is announced as its text changes.
