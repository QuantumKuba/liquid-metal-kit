<p align="center">
  <a href="https://quantumkuba.github.io/liquid-metal-kit/"><img src="docs/logo.webp" width="800" alt="Liquid metal kit. One drop of metal splits into the mark: an L, and the bead that pinched off it."></a>
</p>

<p align="center">
  <b>A React component library made of liquid metal.</b><br>
  Its parts join, pinch off, stretch, and come to rest, in any metal and any colours you like.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/liquid-metal-kit"><img src="https://img.shields.io/npm/v/liquid-metal-kit?style=flat&labelColor=0e1112&color=19e6b1" alt="Version on npm"></a>
  <img src="https://img.shields.io/badge/runtime_dependencies-0-19e6b1?style=flat&labelColor=0e1112" alt="No runtime dependencies">
  <img src="https://img.shields.io/badge/TypeScript-ready-5b6cff?style=flat&labelColor=0e1112" alt="Written in TypeScript">
  <a href="#licence-and-credits"><img src="https://img.shields.io/badge/licence-Apache_2.0-5b6cff?style=flat&labelColor=0e1112" alt="Apache 2.0 licence"></a>
</p>

<p align="center">
  <b><a href="https://quantumkuba.github.io/liquid-metal-kit/">Try it live</a></b> ·
  <b><a href="https://quantumkuba.github.io/liquid-metal-kit/docs/">Docs</a></b> ·
  <a href="#install">Install</a> ·
  <a href="#components">Components</a> ·
  <a href="#your-own-metal">Your own metal</a> ·
  <a href="#effects">Effects</a> ·
  <a href="#from-one-view-to-the-next">Waves</a> ·
  <a href="#use-it-with-an-ai-agent">For AI agents</a>
</p>

<p align="center">
  <a href="https://quantumkuba.github.io/liquid-metal-kit/docs/button/"><img src="docs/parts.webp" width="800" alt="Six parts at work: a bead runs round a button while it saves, tabs and a switch move, a progress ring grows a drop, digits roll, a bar throws a droplet ahead, a slider stretches."></a>
</p>

- **36 animated components**: buttons, menus, dialogs, toasts, form fields, progress, loaders, navigation, droplets and magnets.
- **Three logo effects and six view transitions**, which any part can wear.
- **Real shapes with springs behind them**, drawn with WebGL2. No runtime dependencies besides React 18 or later.
- **Works for everyone**: with a keyboard, a finger and a screen reader, and it respects reduced motion.

## Install

```bash
npm install liquid-metal-kit
```

Or copy the source into `src/liquid-metal`, to own it and change it. Add a folder name to put it elsewhere:

```bash
npx liquid-metal-kit add
```

## Use it with an AI agent

[One skill file](skills/liquid-metal-kit/SKILL.md) tells an agent which part to use when, every prop with an example, and the mistakes to avoid. Add it to your project for Claude Code, Codex, Cursor, OpenCode and others:

```bash
npx skills add QuantumKuba/liquid-metal-kit
```

Or paste this to any agent that can read a web page:

> Read https://quantumkuba.github.io/liquid-metal-kit/SKILL.md, then use Liquid metal kit to …

## Quick start

```tsx
import { LiquidButton, LiquidToaster, liquidToast } from 'liquid-metal-kit';

export function Save() {
  return (
    <>
      <LiquidButton onClick={async () => { await save(); liquidToast('Saved'); }}>Save</LiquidButton>
      <LiquidToaster />
    </>
  );
}
```

A bead of metal runs round the button until `save()` settles. The toast then ripples the whole page as it arrives. There is no stylesheet to import, unless you [render on a server](#good-to-know).

## Components

| Component | Use |
| --- | --- |
| `LiquidRing` | Metal rim around any element. `flowing={false}` slows it to a stop. |
| `LiquidSearch` | Search field. The glass sheds a drop that becomes the caret, and turns into a spinner while `searching`. |
| `LiquidProgress` | Circular progress, or `value={null}` while the total is unknown. |
| `LiquidBar` | Linear progress. Jumps throw a droplet ahead. |
| `LiquidTabs` | One-of-many choice with arrow-key support. Hold the frame and drag it to another choice. |
| `LiquidSwitch` | On/off. |
| `LiquidDrops` | Loose metal for empty and waiting states. The pointer is a magnet that pulls the drops or pushes them off. |
| `LiquidDrip`, `LiquidSplash`, `LiquidTrail` | Droplets for any element: they drip off its edge, splash out of a press, or trail the pointer. |
| `LiquidOrb` | A voice for an assistant: it rests, listens, thinks and speaks, and moves with the sound. |
| `LiquidMagnet`, `LiquidFerrofluid` | Anything leans towards the pointer, and a drop of metal raises spikes at it. |
| `LiquidLoader`, `LiquidVessel`, `LiquidDigits` | Waiting with no number, a vessel that fills, with or without the number riding on its surface, and smooth numerals of metal that are poured into the next value. |
| `LiquidMark` | Any SVG path cast in metal. |
| `LiquidButton` | Sinks under a press, stretches when dragged. Return a promise from `onClick` and a bead runs round it until it settles. |
| `LiquidActionButton` | One async action. Its arrow is a separate drop that melts in, and the label changes letter by letter. `flood` turns the page afterwards. |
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
import { LiquidProgress, LiquidRing } from 'liquid-metal-kit';

<LiquidRing flowing={reading} material="silver" radius={8} thickness={1.5}>
  <LiquidProgress label="Videos read" value={read / total} size={64} />
</LiquidRing>
```

`MetalFx`, `MetalText` and `MetalBadge` from metal-fx are included too. See [docs/metal-fx.md](docs/metal-fx.md), which also covers the iOS and React Native versions of those in `ports/`.

## Your own metal

![The mark in silver, graphite, chromatic and gold, with aurora, ember and orchid accents, and wearing heatmap, molten and gem smoke](docs/metals.jpg)

```tsx
import { LIQUID_ACCENTS, LiquidTheme, liquidMetal } from 'liquid-metal-kit';

const metal = liquidMetal({ metal: 'graphite', accent: ['#19e6b1', '#5b6cff'], accentAmount: 0.45 });

<LiquidTheme.Provider value={metal}>…</LiquidTheme.Provider>
```

`accent` takes one or two hex colours that run through the metal like ink. `LIQUID_ACCENTS` has ready-made pairs: `aurora`, `ember`, `ocean`, `orchid`, `acid`. Panels and text follow the CSS properties `--liquid-panel` (hex), `--liquid-ink`, `--liquid-soft`, `--liquid-line` and `--liquid-danger`, set on `.lm`; the defaults are for a dark page.

`material` is `silver`, `graphite`, `chromatic`, `gold` or your own `LiquidMaterial`. Set it on one component, or on everything inside a `LiquidTheme`.

## Effects

![Heatmap, liquid metal and gem smoke on drops, text and shapes](docs/effects.jpg)

Paper Shaders' three logo effects, each as a component and as a material.

```tsx
import { LiquidHeatmap, LiquidTheme, LiquidButton, gemSmoke } from 'liquid-metal-kit';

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

## From one view to the next

[![A wave of liquid metal carries one view into the next](docs/wave.webp)](https://quantumkuba.github.io/liquid-metal-kit/docs/wave/)

```tsx
import { LiquidWave } from 'liquid-metal-kit';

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

## Moving the whole page

```tsx
import { flushSync } from 'react-dom';
import { floodPage, liquidToast, LiquidToaster, prepareFlood } from 'liquid-metal-kit';

<LiquidToaster />                                  // once, anywhere
liquidToast('Transcript ready', { description: '6,120 words' });

floodPage({ from: button, work: loadNextPage(), change: () => flushSync(() => setPage('next')) });

// Or let one of the six waves carry the page over.
floodPage({ wave: 'sweep', change: () => flushSync(() => setPage('docs')) });

// Once the page has settled: builds what the turn draws with, so the first one starts at once.
prepareFlood({ wave: 'sweep' });
```

The page leans in, then a crest of metal crosses the screen, bending and blurring what it passes. `change` always runs exactly once, also where nothing can play. What bends is a picture of the page, painted to a canvas: images from other origins without CORS, `::before` and `::after` are missing from it while the crest passes.

## Good to know

- All liquid components share one WebGL2 context, separate from the `MetalFx` one.
- A settled component requests no animation frames.
- `prefers-reduced-motion` shows the finished state with no movement.
- Without WebGL2, each part falls back to still CSS metal.
- `useLiquidSurface` exposes the engine for your own shapes. The logo at the top is three bodies on springs: [site/Logo.tsx](site/Logo.tsx).
- `setLiquidConfig({ maxFlowing: 2 })` keeps at most two surfaces flowing at once.
- In Next.js the package can be imported from a server component. Copied source needs `'use client'` in the file that uses it.
- Rendering on a server, as Next.js does? Import `liquid-metal-kit/styles.css` in the root layout, before your own CSS, so that parts are styled before JavaScript runs.
- Tested in Chrome. Safari and Firefox have not been checked yet, so please [report what you find](https://github.com/QuantumKuba/liquid-metal-kit/issues).

## Work on it

```bash
npm install
npm run dev         # the website: home and docs
npm run typecheck   # also checks every example in the skill
npm run build       # the package, in dist
npm run build:site  # the website, in dist-site
npm run deploy:site # puts that on the gh-pages branch, which GitHub Pages serves
node scripts/shoot.mjs # draws the pictures of this page again, with the kit itself
```

## Support the work

The kit is free, also in paid products. If it helps yours, you can [sponsor it on GitHub](https://github.com/sponsors/QuantumKuba).

## Licence and credits

Copyright 2026 Jakub Wojdan. Licensed under the [Apache License 2.0](LICENSE). Use it in anything, also commercially. If you pass on the kit, or something made from it, keep the licence and the credits in [NOTICE](NOTICE) with it.

It stands on other people's work, which keeps its own licence:

- [metal-fx](https://github.com/Jakubantalik/metal-fx) by Jakub Antalik ([MIT](LICENSE-MIT)) is the library this began as.
- [Paper Shaders](https://github.com/paper-design/shaders) by Paper Design, Inc. (Apache 2.0) made the liquid metal, heatmap and gem smoke shaders.
- [liquid-glass](https://github.com/bilalgursen/liquid-glass) by Bilal Abdullah Gürşen (MIT) set the list of parts, the page ripple, and the code that takes a picture of the page.
- [Distortion Waves](https://libraries.dev/waves) by Jakub Antalik (MIT) gave the idea for the waves. The code here is our own.

Powered by Paper Shaders: https://shaders.paper.design
