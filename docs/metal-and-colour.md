# Metal and colour

Four metals, any two accent colours, and three effects that every part can wear.

## Metals

`material` takes a name. Silver is what you get when you say nothing.

```tsx
import { LiquidButton, LiquidTheme } from 'liquid-metal-kit';

const METALS = ['silver', 'graphite', 'chromatic', 'gold'] as const;

export default function Metals() {
  return (
    <div className="row">
      {METALS.map((metal) => (
        <LiquidTheme.Provider key={metal} value={metal}>
          <LiquidButton size="lg">{metal}</LiquidButton>
        </LiquidTheme.Provider>
      ))}
    </div>
  );
}
```

## Accents

`liquidMetal()` mixes a metal of your own. The accent is one hex colour or two, and they run through it like ink.

```tsx
import { LIQUID_ACCENTS, LiquidButton, liquidMetal } from 'liquid-metal-kit';

// Made once, outside the component, so it does not change on every render.
const MIXES = Object.entries(LIQUID_ACCENTS).map(([name, accent]) => [name, liquidMetal({ accent, accentAmount: 0.55 })] as const);

export default function Accents() {
  return (
    <div className="row">
      {MIXES.map(([name, material]) => <LiquidButton key={name} size="lg" material={material}>{name}</LiquidButton>)}
    </div>
  );
}
```

It also takes `accentAmount`, `dispersion`, `softness` and `distortion` from 0 to 1, `repetition` as a number of bands, and `speed`, where 0 is still.

## Set it once

Wrap a page or a section in `LiquidTheme.Provider`. Every part inside wears that metal, and `material` on one part makes an exception. Create the metal outside your component, or in `useMemo`.

```tsx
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

[Heatmap](https://quantumkuba.github.io/liquid-metal-kit/docs/heatmap.md), [Molten](https://quantumkuba.github.io/liquid-metal-kit/docs/molten.md) and [Gem smoke](https://quantumkuba.github.io/liquid-metal-kit/docs/gem-smoke.md) can fill a logo, and they can also be worn by any part.

```tsx
import { gemSmoke, heatmap, LiquidButton, molten } from 'liquid-metal-kit';

const smoke = gemSmoke({ preset: 'opal' }), heat = heatmap({ preset: 'infra' }), oil = molten({ preset: 'oil' });

export default function Worn() {
  return (
    <div className="row">
      <LiquidButton size="lg" material={smoke}>Gem smoke</LiquidButton>
      <LiquidButton size="lg" material={heat}>Heatmap</LiquidButton>
      <LiquidButton size="lg" material={oil}>Molten</LiquidButton>
    </div>
  );
}
```
