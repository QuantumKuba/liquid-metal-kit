---
name: liquid-metal-kit
description: Build React interfaces with Liquid metal kit (npm name liquid-metal-kit), a set of WebGL2 components made of liquid metal. Use when adding or changing Liquid* components, liquidToast, floodPage, metal materials and accent colours, heatmap, gem smoke or molten logo effects, or liquid wave transitions between two views.
license: Apache-2.0
---

# Liquid metal kit

React components whose surfaces are liquid metal: they merge, stretch and come to rest. Works with React 18 and later. There is no provider to set up, and no stylesheet to import unless the app renders on a server (rule 10).

- Docs with live previews: https://quantumkuba.github.io/liquid-metal-kit/docs/ (add `.md` to a page's address for plain Markdown, such as `docs/button.md`)
- Source: https://github.com/QuantumKuba/liquid-metal-kit

## Install

First see whether the project already has it: `liquid-metal-kit` in `package.json`, or a copied folder such as `src/liquid-metal`. If it has a copied folder, import from that folder instead of `'liquid-metal-kit'`.

Otherwise:

```bash
npm install liquid-metal-kit   # as a package (the usual choice)
npx liquid-metal-kit add       # or copy the source into src/liquid-metal, to edit it
```

Everything is a named export:

```tsx
import { LiquidButton, LiquidToaster, liquidToast } from 'liquid-metal-kit';

export function Save({ save }: { save: () => Promise<void> }) {
  return (
    <>
      <LiquidButton onClick={async () => { await save(); liquidToast('Saved'); }}>Save</LiquidButton>
      <LiquidToaster />
    </>
  );
}
```

## Rules

1. **Fields are controlled.** Pass `value` or `checked` together with `onChange`. `onChange` receives the new value, not an event.
2. **Give the required `label`.** Where a prop is listed as `label`, it is the accessible name and TypeScript requires it. An icon-only `LiquidButton` needs `aria-label`.
3. **Return the promise.** `LiquidButton` `onClick`, `LiquidActionButton` `onAction` and `LiquidSlideToConfirm` `onConfirm` show that they are busy until the returned promise settles. Do not build a separate loading state.
4. **Set the metal once.** Use `LiquidTheme.Provider` for a page or section, and `material` for one exception. Create a mixed material outside the component or in `useMemo`.
5. **Give waves and effects a height.** `LiquidWave`, `LiquidHeatmap`, `LiquidMolten`, `LiquidGemSmoke`, `LiquidDrops`, `LiquidTrail` and `LiquidFerrofluid` fill the box you give them.
6. **Put one `LiquidToaster` in the app,** near the root and inside the `LiquidTheme` it should follow.
7. **Wrap page changes in `flushSync`.** The new view must be in the DOM when the `change` callback of `floodPage`, or of a `flood` prop, returns.
8. **Use solid metal sparingly.** One solid button per view; the rest `variant="outline"`. Let `flowing` follow real activity, so that metal rests when nothing is happening.
9. **Next.js:** the npm package can be imported from server components, but handlers and state still need a client component. Copied source always needs `'use client'` in the file that imports it.
10. **Server rendering: import the stylesheet.** In Next.js and other server-rendered apps, add `import 'liquid-metal-kit/styles.css'` to the root layout, before the app's own CSS. Without it, parts look like plain browser buttons until JavaScript runs. Copied source has the file as `styles.css` in its folder. Apps that render only in the browser do not need it.
11. **Do not add fallbacks.** Without WebGL2 the parts draw still CSS metal, and with reduced motion they hold still. Both are built in.

## Which one to use

| Need | Use |
| --- | --- |
| Press to do something | `LiquidButton` |
| One important async action, or an action that turns the page | `LiquidActionButton` |
| Dangerous action that must be deliberate | `LiquidSlideToConfirm`, or `LiquidDialog` with `alert` |
| Related small actions | `LiquidButtonGroup` |
| Many actions, checks or submenus | `LiquidMenu` |
| Extra content beside a button | `LiquidPopover` |
| Pick one of 2 to 5, always visible | `LiquidTabs` |
| Pick one from a longer list | `LiquidSelect` |
| Main sections of an app | `LiquidTabBar` |
| Text, search, number, yes or no | `LiquidInput`, `LiquidSearch`, `LiquidSlider`, `LiquidCheckbox`, `LiquidSwitch` |
| Date or time | `LiquidDateReel` |
| Progress with a known or unknown total | `LiquidProgress`, `LiquidBar` |
| Progress as the main thing on the screen | `LiquidVessel`, or `LiquidDigits` for the number alone |
| Waiting with no number | `LiquidLoader` |
| A voice assistant that listens, thinks and speaks | `LiquidOrb` |
| Empty or waiting state | `LiquidDrops` |
| Drops on an element: dripping, or thrown out by a press | `LiquidDrip`, `LiquidSplash` |
| Something that follows or answers the pointer | `LiquidTrail`, `LiquidMagnet`, `LiquidFerrofluid` |
| Message that something happened | `liquidToast()` |
| Frame around content | `LiquidCard`, `LiquidRing` |
| Logo or icon in metal | `LiquidMark` |
| Logo, word or picture as a large showpiece | `LiquidHeatmap`, `LiquidMolten`, `LiquidGemSmoke` |
| Change one view into another in place | `LiquidWave` |
| Change the whole page | `floodPage()` |

## Metal and colour

`material` takes `'silver'` (default), `'graphite'`, `'chromatic'`, `'gold'`, or a material made by one of these functions:

```tsx
import { gemSmoke, heatmap, LIQUID_ACCENTS, LiquidButton, LiquidTheme, liquidMetal, molten } from 'liquid-metal-kit';

const brand = liquidMetal({ metal: 'graphite', accent: ['#19e6b1', '#5b6cff'], accentAmount: 0.45 });
const ready = liquidMetal({ accent: LIQUID_ACCENTS.ember }); // also aurora, ocean, orchid, acid
const smoke = gemSmoke({ preset: 'opal' });
const heat = heatmap({ preset: 'infra' });
const oil = molten({ preset: 'oil' });

export function Themed() {
  return (
    <LiquidTheme.Provider value={brand}>
      <LiquidButton>Wears the brand metal</LiquidButton>
      <LiquidButton material={smoke}>Wears smoke</LiquidButton>
    </LiquidTheme.Provider>
  );
}
```

`liquidMetal` also takes `dispersion`, `repetition`, `softness`, `distortion`, `accentAmount` (all 0..1 except `repetition`, a band count) and `speed` (0 is still).

Panels and text default to a dark page. For a light page set these CSS variables. `.lm` is the class every part carries:

```css
.lm {
  --liquid-panel: #fbfbfc; /* must be a hex colour */
  --liquid-ink: #15181a;
  --liquid-soft: #565d63;
  --liquid-line: #0000001c;
  --liquid-danger: #b3261e;
}
```

## Components

All take `material`, and `className` and `style` unless noted. Defaults are in brackets.

### LiquidButton

```tsx
<LiquidButton size="lg" onClick={() => save()}>Save</LiquidButton>
<LiquidButton variant="outline" href="/docs">Read the docs</LiquidButton>
<LiquidButton variant="outline" aria-label="Share" icon={<ShareIcon />} />
```

`variant` `solid | outline` [solid], `size` `sm | md | lg | xl` [md], `radius` [10], `icon`, `iconPosition` `start | end` [end], `pull` [true] stretches when dragged, `href` renders a link. Other button attributes pass through.

### LiquidActionButton

```tsx
<LiquidActionButton onAction={() => save()} pendingLabel="Saving" successLabel="Saved" errorLabel="Try again">
  Save changes
</LiquidActionButton>
```

`onActionError`, `resetAfter` ms [2200, 0 stays done], `resetKey` returns it to the start, `icon`, `size` [lg], `flood={{ change, from, wave }}` turns the page once the action succeeds.

### LiquidButtonGroup

```tsx
<LiquidButtonGroup label="Edit">
  <LiquidButtonGroupItem onClick={copy}>Copy</LiquidButtonGroupItem>
  <LiquidButtonGroupSeparator />
  <LiquidButtonGroupItem onClick={share}>Share</LiquidButtonGroupItem>
</LiquidButtonGroup>
```

`label` required, `size` [md], `radius` [10], `orientation` `horizontal | vertical`.

### LiquidMenu

```tsx
<LiquidMenu trigger="Options" label="Options" items={[
  { label: 'Copy link', hint: '⌘C', onSelect: copy },
  { label: 'Share', items: [{ label: 'As a page' }, { label: 'As a file' }] },
  'separator',
  { label: 'Autosave', checked: on, onSelect: () => setOn(!on) },
  { heading: 'Sort by' },
  { label: 'Newest', radio: true, checked: true },
  'separator',
  { label: 'Delete', danger: true, onSelect: remove },
]} />
```

`label` required. An item takes `icon`, `hint`, `disabled`, `danger`, `checked`, `radio`, `items`. `side` `bottom | top`, `align` `start | center | end` [start], `button` holds props for the button. No `className` or `style`.

### LiquidPopover

```tsx
<LiquidPopover trigger="Add a note" label="Add a note">
  {(close) => <LiquidButton onClick={close}>Save note</LiquidButton>}
</LiquidPopover>
```

`trigger` and `label` required. `side`, `align` [center], `button`. No `className`.

### LiquidSelect

```tsx
<LiquidSelect label="Language" value={language} onChange={setLanguage} search="Search languages"
  options={[{ value: 'en', label: 'English' }, { value: 'pl', label: 'Polish' }]} />
```

`value` may be `null`. `placeholder` [Choose], `search` adds a filter field with that placeholder, `empty` [No results], `hideLabel`, `name`, `disabled`.

### LiquidInput

```tsx
<LiquidInput label="Username" start="@" value={text} onChange={setText} error={text ? undefined : 'Enter a name'} />
```

`error` shows a message and shakes the field once. `start`, `end`, `clearable` [true], `clearLabel`, `hideLabel`, `size` [lg], `radius` [10]. Other input attributes pass through.

### LiquidSearch

```tsx
<LiquidSearch label="Search" placeholder="Search notes" value={text} onChange={setText}
  onSearch={(query) => find(query)} searching={busy} />
```

`onSearch` runs on Enter. `searching` turns the magnifying glass into a spinner. `hint`, `height` [52], `radius` [12].

### LiquidCheckbox

```tsx
<LiquidCheckbox checked={on} onChange={setOn}>Email me updates</LiquidCheckbox>
```

`indeterminate`, `size` [22], `disabled`. Without children, give `aria-label`.

### LiquidSwitch

```tsx
<LiquidSwitch label="Autosave" checked={on} onChange={setOn} />
```

`label` required and not shown, so add visible text beside it. `size` is the height [26]. `variant` `'drop'` [default, a knob that stretches as it crosses] or `'bead'` [loose metal in a metal rim: it pours across, splashes against the far end and wobbles to rest; best from `size` 32 up].

### LiquidSlider

```tsx
<LiquidSlider label="Volume" value={amount} onChange={setAmount} min={0} max={100} step={1} />
```

`showValue` [true] shows the label and number, `format` is `Intl.NumberFormatOptions`, `name`, `disabled`.

### LiquidSlideToConfirm

```tsx
<LiquidSlideToConfirm onConfirm={() => remove()} pendingLabel="Deleting" successLabel="Deleted">
  Slide to delete everything
</LiquidSlideToConfirm>
```

The child must be a string. `onConfirmError`, `errorLabel`, `threshold` [0.9], `resetAfter` [2400, 0 stays confirmed], `flood`.

### LiquidTabs

```tsx
<LiquidTabs label="View" value={view} onChange={setView}
  options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Mine' }]} />
```

A radio group, so show the matching content yourself. Hold the frame and it lifts; drag it to another choice and let go. An option may have an `icon`. `orientation` `'horizontal' | 'vertical'`, `size`, `name` for a form, `radius` [6], `thickness` [1.5], `fill` RGBA 0..1.

### LiquidTabBar

```tsx
<LiquidTabBar label="Main" value={view} onChange={setView}
  items={[{ value: 'all', label: 'Home', icon: <HomeIcon /> }, { value: 'mine', label: 'Library' }]} />
```

An item may have `href`. The slug can be held and dragged to another item.

### LiquidDateReel

```tsx
<LiquidDateReel label="Remind me" mode="datetime" value={when} onChange={setWhen} years={[2024, 2030]} />
```

`value` is `YYYY-MM-DD` for `mode="date"` [default], `HH:MM` for `time`, or both joined by `T` for `datetime`. 24-hour. `minuteStep` `1 | 5 | 10 | 15 | 30` [5], `locale` [en-GB], `name`.

### LiquidDialog

```tsx
<LiquidDialog open={open} onClose={() => setOpen(false)} title="Delete this topic?" alert>
  {(close) => <LiquidButton onClick={close}>Keep it</LiquidButton>}
</LiquidDialog>
```

Rises from what was pressed. `alert` means it must be answered: pressing outside does nothing. `dim`, `width`, `radius`. No `className` or `style`.

### LiquidToaster

```tsx
<LiquidToaster side="top" align="end" />
```

```ts
const id = liquidToast('Topic deleted', { description: '14 quotes', action: { label: 'Undo', onClick: undo } });
liquidToast.dismiss(id);
```

Toast options: `description`, `icon`, `action`, `duration` ms [5000, 0 keeps it], `urgent`. Toaster: `side` `top | bottom` [top], `align` [end], `offset` [16], `ripple` [true] bends the whole page as a toast arrives; set `ripple={false}` where toasts are frequent.

### LiquidAccordion

```tsx
<LiquidAccordion defaultOpen={[0]} items={[
  { title: 'What gets saved', content: 'Everything on the page.' },
  { title: 'Who can see it', content: 'Only you.' },
]} />
```

`multiple`, `radius` [14]. Up to 12 items. An item may be `disabled`.

### LiquidCarousel

```tsx
<LiquidCarousel label="Quotes" slideSize="min(78%, 380px)" interval={4000}>
  {quotes.map((quote) => <LiquidCard key={quote}>{quote}</LiquidCard>)}
</LiquidCarousel>
```

Children must be an array. `interval` adds a play button.

### LiquidCard

```tsx
<LiquidCard><h3>Card title</h3><p>The rim leans to the pointer.</p></LiquidCard>
```

Takes the props of `LiquidRing`. `radius` [14].

### LiquidRing

```tsx
<LiquidRing flowing={busy} radius={12} thickness={2} style={{ padding: 20 }}>Reading the file</LiquidRing>
```

A metal rim round any content. `flowing` [true]; set it to false to let the metal rest. `radius` [8], `thickness` [1.5], `interactive` [true].

### LiquidBadge

```tsx
<LiquidBadge variant="solid">Verified</LiquidBadge>
```

`variant` `solid | outline` [outline]. `run` moves long text through it, `seconds` [9] for one pass.

### LiquidCounter

```tsx
<LiquidCounter value={amount} format={{ style: 'currency', currency: 'EUR' }} />
```

`locales` [en-US]. No `material`.

### LiquidProgress

```tsx
<LiquidProgress label="Upload" value={done / total} size={96} thickness={8}>
  <b>{Math.round((done / total) * 100)}%</b>
</LiquidProgress>
```

`value` is 0..1, or `null` while the total is unknown. `size` [64], `thickness` [5], `track`.

### LiquidBar

```tsx
<LiquidBar label="Upload" value={done / total} />
```

`value` is 0..1. `height` [8], `track`.

### LiquidLoader

```tsx
<LiquidLoader label="Loading your library" />
<LiquidLoader label="Sending" variant="beads" size={28} />
```

Waiting with no number. `variant` `'orbit'` [default, a comet round a figure of eight] or `'beads'` [a swell passed along three beads], `size` [40] is the height in px.

### LiquidVessel

```tsx
<LiquidVessel label="Upload" value={done / total} />
<LiquidVessel label="Water today" value={done / total} material="gold">{done} of {total}</LiquidVessel>
```

Progress as a level of metal that rises and slops. `showValue` [false] puts the percentage on a float of frosted glass that rides on the surface, readable over any metal or effect; children go on the float in its place. `value` 0..1, `size` [112], `radius` [round], `float` [true; false keeps it in the middle], `track`. Any outline through `style={{ clipPath }}`. It takes any `material`, the effects included.

### LiquidDigits

```tsx
<LiquidDigits value={done / total} format={{ style: 'percent' }} places={4} size={64} />
```

A number in one piece of metal, with smooth round numerals. All numerals are equally wide, so it stands still while it counts. `change` [pour] is how one number becomes the next: `pour`, `bead` and `whirl` are quiet enough for a loader; `melt`, `burst` and `spikes` are for a number that is an event, such as a final score. `format` is `Intl.NumberFormatOptions`, `locales`, `size` [72] is the height in px (drawn smaller where the whole number has no room), `places` keeps that many places so the width holds still (4 for a percentage), `font` takes the numerals from a font of yours (such as `900 ui-rounded`) in place of the kit's own, `flowing`. It takes any `material`, the effects included.

### LiquidOrb

```tsx
<LiquidOrb state={busy ? 'thinking' : 'listening'} size={160} />
```

A voice for an assistant. `state` `'idle' | 'listening' | 'thinking' | 'speaking'`, `variant` `'drop'` [default, one body whose rim rings in standing waves while it listens and that swells while it speaks], `'ferrofluid'` [all spikes] or `'drops'` [a cloud of small drops that sound pulls in and throws off], `level` 0..1 is how loud the sound is now (a number, or the ref `useLiquidLevel(stream)` returns for a `MediaStream`; left out, it keeps a rhythm of its own), `size` [160], `label` [Assistant]. It takes any `material`, the effects included.

### LiquidDrops

```tsx
<LiquidDrops active={busy} style={{ height: 200 }} />
```

`active` false gathers the drops into one that rests. `count` 1..9 [6], `interactive` [true], `magnet` `'pull'` [default, the drops come to the pointer] or `'push'` [they are driven off].

### LiquidDrip

```tsx
<LiquidDrip style={{ padding: 24 }}>Fresh from the furnace</LiquidDrip>
<LiquidDrip thickness={0}><LiquidButton>Pour</LiquidButton></LiquidDrip>
```

Wraps anything: drops swell along its lower edge, let go and fall. `rate` [0.7 a second], `fall` [72 px], `drop` [12 px], `thickness` [1.5; 0 draws no rim, for something that is metal already], `radius` [12], `active`.

### LiquidSplash

```tsx
<LiquidSplash><LiquidButton onClick={save}>Save</LiquidButton></LiquidSplash>
```

Wraps anything that is pressed: a press throws drops out from under the finger. `count` [9], `reach` [72 px], `drop` [11 px], `press` [true], and `splashKey`: change it to splash from the middle without a press.

### LiquidTrail

```tsx
<LiquidTrail style={{ height: 240 }} />
```

A drop that follows the pointer across its box with a tail of beads. It may hold children. `count` [7], `size` [26 px]. It needs a height. A finger in the box moves the drop and not the page: give a box that fills a phone screen `style={{ touchAction: 'pan-y' }}`.

### LiquidMagnet

```tsx
<LiquidMagnet><LiquidButton onClick={share}>Share</LiquidButton></LiquidMagnet>
```

What it holds leans towards the pointer as it comes near, or towards a finger held on or beside it. `reach` [80 px], `pull` [14 px], `pole` `'pull' | 'push'`, `disabled`. No WebGL involved: it works on any element.

### LiquidFerrofluid

```tsx
<LiquidFerrofluid style={{ height: 280 }} />
```

A drop of metal that raises spikes at a magnet. The pointer is the magnet; give `magnet={{ x, y }}` (shares of the box) to place one yourself. `size` [0.36], `spikes` [9], `strength` [1], `flowing`. It needs a height.

### LiquidMark

```tsx
<LiquidMark path="M32 2S8 26 8 40a24 22 0 0 0 48 0C56 26 32 2 32 2z" viewBox={[64, 64]} size={96} label="Drop" />
```

`path` is SVG path data, `viewBox` its width and height. `size` is the height [48], `flowing` [true].

### LiquidWave

```tsx
<LiquidWave wave="tide" open={open} style={{ height: 420, borderRadius: 20 }}
  next={<Answer onBack={() => setOpen(false)} />}>
  <Question onAsk={() => setOpen(true)} />
</LiquidWave>
```

`children` is the first view, `next` the second, `open` picks one and may change halfway. `wave`: `tide` rises and drains, `pour` runs down, `sweep` crosses, `crown` bursts from the press, `drops` open like lenses, `flood` runs out from the press. `from` is `top | bottom | left | right | press` or a point. `duration` ms, `metal` and `rim` multiply thickness, `scrub` 0..1 holds the wave for a drag or scroll, `onFinish`. Give both views their own background. Without `next` the wave passes over the view and changes nothing; a ref has `pulse()` to do that on demand.

### LiquidHeatmap

```tsx
<LiquidHeatmap text="metal" font="800 Inter" preset="infra" outerGlow={0.7} style={{ height: 320 }} />
```

`preset` `default | sepia | infra | aurora | mono`. `colors` cool to hot, `colorBack`, `contour`, `angle`, `noise`, `innerGlow`, `outerGlow`.

### LiquidMolten

```tsx
<LiquidMolten image="/logo.svg" preset="noir" style={{ height: 320 }} label="Our logo" />
```

`preset` `default | noir | backdrop | stripes | oil`. `colorBack`, `colorTint`, `repetition` 1..10, `softness`, `shiftRed`, `shiftBlue`, `distortion`, `contour`, `angle`.

### LiquidGemSmoke

```tsx
<LiquidGemSmoke shape="diamond" preset="opal" style={{ height: 320 }} />
```

`preset` `default | fire | fluorescent | infrared | opal`. `colors` thin to dense, `colorBack`, `colorInner`, `innerDistortion`, `outerDistortion`, `innerGlow`, `outerGlow`, `offset`, `angle`, `size`.

All three effects share these. What they fill, pick one: `image` (address or file; other sites need CORS), `path` with `viewBox`, `text` with `font`, or `shape` `none | circle | daisy | diamond | metaballs | drop | ring`. Also `speed` [1], `flowing`, `fit`, `scale`, `rotation`, `offsetX`, `offsetY`, `interactive` [true], `label`, and `children` shown on top. `colors="theme"` (on `LiquidMolten`, `colorTint="theme"`) uses the accents of the surrounding `LiquidTheme`.

## The whole page

### floodPage

```tsx
import { flushSync } from 'react-dom';
import { floodPage, ripplePage } from 'liquid-metal-kit';

export async function openNext(button: HTMLElement, load: Promise<unknown>, show: () => void) {
  await floodPage({ from: button, work: load, change: () => flushSync(show) });
}

export function nudge(x: number, y: number) {
  ripplePage({ x, y }, { metal: 0 }); // bends the page and changes nothing
}
```

Add `wave: 'sweep'`, or any other wave of `LiquidWave`, to turn the page with that wave instead of the plain flood. `flood={{ change, wave: 'sweep' }}` on `LiquidActionButton` and `LiquidSlideToConfirm` does the same.

`prepareFlood({ wave, material })` builds what a turn draws with, so the first one starts at once on a phone. Call it about a second after the page has settled, with the same `wave` and `material`.

On phones, put `overflow-x: clip` on both `html` and `body`. Metal reaches past its box, and a page wider than the screen is zoomed out.

`change` always runs exactly once, also where nothing can play. `from` is an element, a point or a side [top]. `work` is waited for first. `material`, `duration`.

`floodPage`, `ripplePage`, `LiquidWave` and toasts bend a picture of the page. Images from other sites without CORS, `::before` and `::after` are missing from that picture while the metal passes. If something important disappears for a moment, that is why.

## Performance

- All liquid parts share one WebGL2 context, and settled parts ask for no frames.
- On a page with many parts, call `setLiquidConfig({ maxFlowing: 2 })` once, or `setLiquidConfig({ maxDpr: 2 })` to draw a little coarser.

## Also included

`MetalFx`, `MetalText` and `MetalBadge` come from metal-fx, the library this kit is built on: https://github.com/QuantumKuba/liquid-metal-kit/blob/main/docs/metal-fx.md. For your own shapes there are `useLiquidSurface`, `LiquidSurface`, `Spring` and `buildSdf`.

If the kit's source is copied or redistributed, keep `LICENSE`, `LICENSE-MIT` and `NOTICE` with it.
