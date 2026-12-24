---
title: Introduction
description: React components whose surfaces are liquid metal. They merge, stretch, pinch off and come to rest.
also: start, overview, about, browser support
---
Every part in this kit is a small body of metal with weight. Press a button and it sinks. Drag it and it stretches after you. Open a menu and a drop leaves the button, swells into a panel, and the neck between them snaps.

::cards

## How it works

The kit draws with WebGL2. All parts share one drawing context, however many you put on a page, and a part that has come to rest asks for no frames at all. Under each surface is ordinary HTML: a real button, a real input, a real dialog. That is what a keyboard and a screen reader meet.

There is no provider to set up, and no stylesheet to import unless you [render on a server](installation#with-next-js). React is the only thing it needs.

## Browser support

It works in browsers with WebGL2, which current versions of Chrome, Edge, Firefox and Safari have. Where WebGL2 is missing, each part draws still metal in CSS and keeps working. With reduced motion switched on, the metal holds still.

It is developed and checked in Chrome. If something looks off in Safari or Firefox, please [open an issue](https://github.com/QuantumKuba/liquid-metal-kit/issues).

## One rule worth keeping

Metal draws the eye, so spend it once. Give each view one solid button and let the rest be outlines. Let metal flow while something is happening, and let it rest when nothing is.
