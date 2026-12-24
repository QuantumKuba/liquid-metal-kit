---
title: Metal and colour
description: Four metals, any two accent colours, and three effects that every part can wear.
also: theme, color, colour, accent, gold, silver, brand, provider
---
::lab

## Metals

`material` takes a name. Silver is what you get when you say nothing.

::preview metals

## Accents

`liquidMetal()` mixes a metal of your own. The accent is one hex colour or two, and they run through it like ink.

::preview accents

It also takes `accentAmount`, `dispersion`, `softness` and `distortion` from 0 to 1, `repetition` as a number of bands, and `speed`, where 0 is still.

## Set it once

Wrap a page or a section in `LiquidTheme.Provider`. Every part inside wears that metal, and `material` on one part makes an exception. Create the metal outside your component, or in `useMemo`.

```tsx theme.tsx
import { LiquidButton, LiquidTheme, liquidMetal } from 'liquid-metal-kit';

const brand = liquidMetal({ metal: 'graphite', accent: ['#19e6b1', '#5b6cff'], accentAmount: 0.45 });

export function Page() {
  return (
    <LiquidTheme.Provider value={brand}>
      <LiquidButton>Wears the brand metal</LiquidButton>
      <LiquidButton material="gold">Wears gold</LiquidButton>
    </LiquidTheme.Provider>
  );
}
```

## Effects as a metal

[Heatmap](heatmap), [Molten](molten) and [Gem smoke](gem-smoke) can fill a logo, and they can also be worn by any part.

::preview worn-effects
