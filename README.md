# metal-fx

Animated WebGL "liquid metal" effect for React. Wrap a button, chip, or icon and it gets a real-time metal ring with optional proximity reflection on neighbouring elements.

[Live demo](https://metal.jakubantalik.com) · [Repository](https://github.com/Jakubantalik/metal-fx) · [Report an issue](https://github.com/Jakubantalik/metal-fx/issues)

## v2

v2 replaces the plasma shader with [Paper Shaders'](https://github.com/paper-design/shaders) `liquidMetal` (Apache-2.0, see `NOTICE`) and adds:

- `MetalText` — metal inside the glyphs of any text, with an inner-shadow rim.
- `MetalBadge` — the "New" pill: white fill, metal rim, clean core under the label.
- `useMetalBend(ref)` — cursor-driven liquid dent of the ring (spring physics, vector outline).
- `useMetalTextReflection(ref)` — a neighbouring text catches the metal on its letterforms.
- `innerShadow` prop — light rim along the ring's top inside edge.
- Cursor light — the ring lights the pointer (`setCursorSprite`, `setCursorLightConfig`); opt-in, macOS sprite required.
- Baked-sprite glow: ~10× cheaper than v1's SVG filters, same look.
- Live-tunable `GLOW`, `REFLECTION_OCCLUDER` and `CURSOR_LIGHT` configs.

Requires WebGL2 (`isMetalFxSupported()`); unsupported browsers render the plain child. Presets, variants and the `MetalFx` props from v1 are unchanged. To stay on the old engine: `npm install metal-fx@1`.

## Install

```bash
npm install metal-fx
```

## Quick start

```tsx
import { MetalFx } from 'metal-fx';

function App() {
  return (
    <MetalFx variant="button">
      <button className="upgrade-pill">Upgrade to Pro</button>
    </MetalFx>
  );
}
```

The component wraps a single child host element, measures it, and paints an animated metal ring on top. The child stays fully interactive — overlays sit above it with `pointer-events: none`.

## Variants

```tsx
<MetalFx variant="button">  {/* Pill silhouette, 1 px ring, scale 1.6 */}
  <button>Upgrade to Pro</button>
</MetalFx>

<MetalFx variant="circle">  {/* Compact circle, 2 px ring, scale 1.3 */}
  <button>↑</button>
</MetalFx>
```

## Presets

Three bundled palettes, each with a tuned dark and light mode block:

```tsx
<MetalFx preset="chromatic" />  {/* Iridescent rainbow (default) */}
<MetalFx preset="silver" />     {/* Cool steel */}
<MetalFx preset="gold" />       {/* Warm gold */}
```

## Theme

```tsx
<MetalFx theme="auto" />    {/* Follows prefers-color-scheme (default) */}
<MetalFx theme="dark" />    {/* Pin to dark backgrounds */}
<MetalFx theme="light" />   {/* Pin to light backgrounds */}
```

`auto` reads the OS / browser theme on mount and subscribes to live changes via `matchMedia('(prefers-color-scheme: dark)')`, so the metal frame switches over instantly when the user toggles their system theme. SSR-safe — the initial render falls back to `dark` and rehydrates to the resolved theme on the client.

If your app has its own theme toggle that doesn't follow the OS, drive `theme` from your app state instead:

```tsx
const appTheme = useAppTheme(); // 'dark' | 'light'
<MetalFx theme={appTheme}>...</MetalFx>
```

## Strength

```tsx
<MetalFx strength={0.7}>  {/* 70% effect intensity */}
  <button>Upgrade to Pro</button>
</MetalFx>
```

`strength` runs from `0` (invisible) to `1` (full, default). It scales the canvas and glow opacity without changing the underlying shader animation.

## Paused

```tsx
<MetalFx paused>
  <button>Upgrade to Pro</button>
</MetalFx>
```

Freezes the shader on its current frame. The metal silhouette stays visible.

## Proximity reflection (dark mode only)

Pass refs to neighbouring elements and they receive a soft, mirrored reflection of the metal ring:

```tsx
const sendRef = useRef<HTMLButtonElement>(null);
const chipRef = useRef<HTMLButtonElement>(null);

<>
  <button ref={chipRef}>Tools</button>
  <MetalFx variant="circle" reflectionTargets={[chipRef]}>
    <button ref={sendRef} aria-label="Send">↑</button>
  </MetalFx>
</>
```

Reflections are skipped automatically when the resolved theme is `light` — no DOM scanning, no per-frame work in light mode.

## Performance

- One shared WebGL context is reused across every mounted `<MetalFx>` on the page. The shader is compiled once.
- A single `requestAnimationFrame` loop drives every instance. Per-frame work for one mount: a `gl.drawArrays` plus N×`drawImage` copies (one per visible instance).
- `IntersectionObserver` pauses per-instance copies when the host scrolls offscreen. When every instance is offscreen the GL render is skipped too.
- `ResizeObserver` callbacks are debounced through RAF.
- The GL context, program, and buffer are released when the last `<MetalFx>` unmounts.

## Server-side rendering

The component renders a transparent placeholder during SSR and only mounts the WebGL pipeline after hydration on the client. No flash of broken effect, no SSR errors.

## Sizing

`MetalFx` does not force any dimensions onto the wrapped child — the wrapper sizes itself to whatever the child renders. Style your child the way you normally would (intrinsic content, CSS class, or inline style):

```tsx
// Pattern 1 (recommended): size the child.
<MetalFx variant="circle">
  <button style={{ width: 36, height: 36 }} aria-label="Send">↑</button>
</MetalFx>

<MetalFx>
  <button className="rounded-full px-6 h-10">Upgrade to Pro</button>
</MetalFx>
```

If you want a metal frame larger than the child (e.g. padding around an icon), size the wrapper instead and explicitly stretch the child to fill:

```tsx
// Pattern 2: size the wrapper, child fills.
<MetalFx style={{ width: 36, height: 36 }} variant="circle">
  <button style={{ width: '100%', height: '100%' }} aria-label="Send">↑</button>
</MetalFx>
```

Both patterns work; pick whichever fits your layout. The wrapper is `display: inline-flex` so it lays out inline like a button.

## Custom border radius

By default `MetalFx` reads the computed `border-radius` of the wrapped child each resize. Pass an explicit override when needed:

```tsx
<MetalFx borderRadius={20}>
  <button>Upgrade to Pro</button>
</MetalFx>
```

## Liquid components

This fork adds parts whose shape is liquid as well as their surface: bodies that merge and split, move on springs, and come to rest.

| Component | Use |
| --- | --- |
| `LiquidRing` | Metal rim around any element. `flowing={false}` slows it to a stop. |
| `LiquidSearch` | Search field. The glass sheds a drop that becomes the caret, and turns into a spinner while `searching`. |
| `LiquidProgress` | Circular progress, or `value={null}` while the total is unknown. |
| `LiquidBar` | Linear progress. Jumps throw a droplet ahead. |
| `LiquidTabs` | One-of-many choice with arrow-key support. |
| `LiquidSwitch` | On/off. |
| `LiquidDrops` | Loose metal for empty and waiting states. |
| `LiquidMark` | Any SVG path cast in metal. |
| `LiquidButton` | Sinks under a press, stretches when dragged. Return a promise from `onClick` and a bead runs round it until it settles. |
| `LiquidActionButton` | One async action. Its arrow is a separate drop that melts in. `flood` turns the page afterwards. |
| `LiquidButtonGroup`, `…Item`, `…Separator` | Related actions in one body. |
| `LiquidBadge` | Small label; `run` moves the text through it. |
| `LiquidCard` | Pane whose rim leans to the pointer. |
| `LiquidCheckbox`, `LiquidSlider`, `LiquidInput`, `LiquidSelect` | Form fields. |
| `LiquidSlideToConfirm` | Pull the drop to the end to run one deliberate action. |
| `LiquidCounter` | Digits roll to a new number. |
| `LiquidMenu`, `LiquidPopover`, `LiquidDialog` | Panels that well out of what was pressed. Menus take checks, choices and submenus. |
| `LiquidAccordion` | Rows share one body; the open one pulls free. |
| `LiquidToaster`, `liquidToast()` | Toasts that ripple the whole page as they arrive. |
| `LiquidWave` | Metal carries one view into the next. Six waves, or your own. |
| `LiquidTabBar`, `LiquidCarousel`, `LiquidDateReel` | Navigation, slides, and date or time wheels. |
| `floodPage()`, `ripplePage()` | The page-wide effects on their own. |

```tsx
import { LiquidProgress, LiquidRing, setLiquidConfig } from 'metal-fx';

setLiquidConfig({ maxFlowing: 2 }); // optional: at most two surfaces flow at once

<LiquidRing flowing={reading} material="silver" radius={8} thickness={1.5}>
  <LiquidProgress label="Videos read" value={read / total} size={64} />
</LiquidRing>
```

### Effects

Paper Shaders' three logo effects, each as a component and as a material.

```tsx
import { LiquidHeatmap, LiquidTheme, LiquidButton, gemSmoke } from 'metal-fx';

<LiquidHeatmap path={logo} viewBox={[64, 48]} preset="infra" outerGlow={0.7} style={{ height: 320 }} />

<LiquidTheme.Provider value={gemSmoke({ preset: 'opal' })}>
  <LiquidButton>Every part inside wears it</LiquidButton>
</LiquidTheme.Provider>
```

| Component | Material | Presets | Settings |
| --- | --- | --- | --- |
| `LiquidHeatmap` | `heatmap()` | default, sepia, infra, aurora, mono | `colors`, `colorBack`, `contour`, `angle`, `noise`, `innerGlow`, `outerGlow` |
| `LiquidMolten` | `molten()` | default, noir, backdrop, stripes, oil | `colorBack`, `colorTint`, `repetition`, `softness`, `shiftRed`, `shiftBlue`, `distortion`, `contour`, `angle` |
| `LiquidGemSmoke` | `gemSmoke()` | default, fire, fluorescent, infrared, opal | `colors`, `colorBack`, `colorInner`, `innerDistortion`, `outerDistortion`, `innerGlow`, `outerGlow`, `offset`, `angle`, `size` |

- Fill anything: `image` (an address or file), `path`, `text` with `font`, or a `shape`: `none`, `circle`, `daisy`, `diamond`, `metaballs`, `drop`, `ring`.
- `colors="theme"` (on `LiquidMolten`, `colorTint="theme"`) takes the accents of the surrounding `LiquidTheme`.
- The material works wherever a metal does: one part's `material`, a theme, `LiquidWave`, `floodPage` and `ripplePage`.
- They answer to a pointer (`interactive={false}` turns that off), stop when out of view, and hold still with reduced motion. Without WebGL2 they show a still gradient.
- `LiquidMolten` is Paper Shaders' Liquid Metal. `liquidMetal()` is this kit's own metal.

### Your own metal

```tsx
import { LIQUID_ACCENTS, LiquidTheme, liquidMetal } from 'metal-fx';

const metal = liquidMetal({ metal: 'graphite', accent: ['#19e6b1', '#5b6cff'], accentAmount: 0.45 });

<LiquidTheme.Provider value={metal}>…</LiquidTheme.Provider>
```

`accent` takes one or two hex colours that run through the metal like ink. `LIQUID_ACCENTS` has ready-made pairs: `aurora`, `ember`, `ocean`, `orchid`, `acid`. Panels and text follow the CSS properties `--liquid-panel` (hex), `--liquid-ink`, `--liquid-soft`, `--liquid-line` and `--liquid-danger`, set on `.lm`; the defaults are for a dark page.

### Moving the whole page

```tsx
import { flushSync } from 'react-dom';
import { floodPage, liquidToast, LiquidToaster } from 'metal-fx';

<LiquidToaster />                                  // once, anywhere
liquidToast('Transcript ready', { description: '6,120 words' });

floodPage({ from: button, work: loadNextPage(), change: () => flushSync(() => setPage('next')) });
```

The page leans in, then a crest of metal crosses the screen, bending and blurring what it passes. `change` always runs exactly once, also where nothing can play. What bends is a picture of the page, painted to a canvas: images from other origins without CORS, `::before` and `::after` are missing from it while the crest passes.

### From one view to the next

```tsx
import { LiquidWave } from 'metal-fx';

<LiquidWave wave="tide" open={answered} next={<Answer />} style={{ height: 420, borderRadius: 20 }}>
  <Question onAsk={() => setAnswered(true)} />
</LiquidWave>
```

| Wave | |
| --- | --- |
| `tide` | A heavy swell from below that throws drops ahead and drains away. |
| `pour` | Metal runs over the top edge; fingers stretch, beads pinch off. |
| `sweep` | A smooth blade crosses and sheds ribbons that snap into beads. |
| `crown` | A drop lands on the press and bursts into a crown. |
| `drops` | Beads gather, join, and open like lenses onto the next view. |
| `flood` | A rope of metal runs out from the press. |

- `from` is an edge, `press` or a point. `material`, `metal`, `rim` and `duration` tune it.
- Change `open` on the way and the wave turns round where it is. `scrub={0..1}` holds it, for a drag or a scroll.
- Leave `next` out and the wave passes over the view without changing it. `ref.current.pulse()` does the same on demand.
- With reduced motion, or without WebGL2, the views cross-fade. The hidden view is `inert`, and keyboard focus moves along.
- Pass a `WaveKind` (three GLSL functions) as `wave` for one of your own; `src/liquid/waves/flood.ts` is the shortest to start from.
- It bends a picture of each view, with the same limits as `floodPage`. Give the view a size: both views share it.

`material` is `silver`, `graphite`, `chromatic`, `gold` or your own `LiquidMaterial`, and is set per component or by `LiquidTheme`. The `MetalFx` presets above are still shared by the whole page.

- All liquid components share one WebGL2 context, separate from the `MetalFx` one.
- A settled component requests no animation frames.
- `prefers-reduced-motion` shows the finished state with no movement.
- Without WebGL2, each part falls back to still CSS metal.
- `useLiquidSurface` exposes the engine for your own shapes.

## License

MIT &copy; [Jakub Antalik](https://github.com/Jakubantalik). See [LICENSE](./LICENSE).

## Native ports (v2)

The v2 effect is also available for the phone, in `ports/`:

- **SwiftUI** — `ports/ios/MetalFxKit` (iOS 17+, Metal shader via SwiftUI
  `colorEffect` / `layerEffect`). `MetalFx`, `MetalText`, `MetalBadge`,
  `.metalReflection(of:)` / `MetalReflectionScope`, tilt- and
  magnet-driven bend, glow and inner shadow. Demo app in
  `ports/ios/MetalFxDemo` (`./run.sh`).
- **React Native** — `ports/react-native/metal-fx-native` (react-native-skia +
  Reanimated 4, everything on the UI thread). Same components; `<MetalReflection>`,
  `<MetalReflectionText>`, `<MetalEdgeHalo>`. Expo example in
  `ports/react-native/example`.

Both ports render the same material (Paper's `liquidMetal`, ported to MSL and
SkSL) with the same presets and tuning as the web; there is no cursor on a
phone, so the cursor light is web-only and the phone's tilt plays the pointer.
