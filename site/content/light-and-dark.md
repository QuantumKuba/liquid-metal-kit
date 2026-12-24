---
title: Light and dark
description: Panels and text follow five CSS variables. The kit starts out dark.
also: dark mode, light mode, theme, colour scheme, color scheme
---
## The variables

The metal needs no theme. Panels, text and lines do, and they start out dark. Every part carries the class `lm`, so set the variables there.

```css
.lm {
  --liquid-panel: #fbfbfc; /* must be a hex colour */
  --liquid-ink: #15181a;
  --liquid-soft: #565d63;
  --liquid-line: #0000001c;
  --liquid-danger: #b3261e;
}
```

| Variable | Colours |
| --- | --- |
| `--liquid-panel` | Menus, dialogs, fields and toasts |
| `--liquid-ink` | Text and icons |
| `--liquid-soft` | Secondary text and placeholders |
| `--liquid-line` | Hairlines between rows |
| `--liquid-danger` | Errors and dangerous menu rows |

The panel is drawn in WebGL, so `--liquid-panel` has to be a hex colour. The others can be any CSS colour.

## Switching

Put the light values behind whatever your app uses to switch, such as a class or an attribute on `html`. Metal that is on screen picks the change up by itself. This site does it with `data-light`. Try the button at the top of the page.

```css
[data-light] .lm { --liquid-panel: #fbfbfc; --liquid-ink: #15181a; }
```
