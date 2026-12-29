---
title: Installation
description: Add the package, or copy the source into your project and make it yours.
also: npm, npx, pnpm, yarn, bun, setup, Next.js, Vite, Electron
---
## As a package

The usual choice. Updates come through npm.

::install

Works with React 18 and later, in Vite, Next.js and anything else that bundles React.

## As source

To change the parts themselves, copy them into your project instead. This puts them in `src/liquid-metal` and tells you about the one package they need.

```bash
npx liquid-metal-kit add
```

Import from that folder rather than from `liquid-metal-kit`. Keep `LICENSE`, `LICENSE-MIT` and `NOTICE` beside the code.

## Your first part

Everything is a named export. Return the promise from `onClick` and the button shows that it is busy until the work is done.

```tsx save.tsx
import {
  LiquidButton, LiquidToaster, liquidToast,
} from 'liquid-metal-kit';

export function Save({ save }: { save: () => Promise<void> }) {
  return (
    <>
      <LiquidButton onClick={async () => {
        await save();
        liquidToast('Saved');
      }}>
        Save
      </LiquidButton>
      <LiquidToaster />
    </>
  );
}
```

`LiquidToaster` stands once in the whole app, near the root.

## On phones

Metal reaches a little past its own box. Near the edge of the screen that can make the page wider than the screen, and a phone then zooms out to fit it. One rule in your CSS prevents this.

```css
html, body { overflow-x: clip; }
```

## With Next.js

The package can be imported from a server component. State and handlers still need a client component, so a file with an `onClick` starts with `'use client'`. Copied source always needs `'use client'` in the file that imports it.

The parts add their stylesheet when JavaScript starts. A page rendered on a server is on screen before that, so import the stylesheet in the root layout too, before your own CSS:

```tsx app/layout.tsx
import 'liquid-metal-kit/styles.css';
import './globals.css';
```

The parts then have their shape from the first paint, and also without JavaScript. The same goes for any other server rendering. An app that renders only in the browser does not need the file.

Copied source has the file as `styles.css` in its folder. It repeats the CSS in `liquid/parts.tsx`, so change both.
