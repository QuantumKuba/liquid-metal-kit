---
title: Menu
component: LiquidMenu
description: Actions, checks, choices and submenus that well out of one button.
also: dropdown, dropdown menu, context menu, actions
---
::preview menu

:::use
- Actions that do not all fit on the page.
- Settings you turn on and off in passing.
- Choosing a sort order, with `radio` items.
:::not
- Choosing a value in a form. Use a [Select](select).
- Text, fields or anything that is not a list. Use a [Popover](popover).
:::end

::install
::usage LiquidMenu

## Motion

A drop leaves the button, swells into the panel, and the neck between them snaps. Inside, a piece of metal follows the highlighted row and stretches as it goes from one to the next.

## Items

An item is an object with a `label`, or `'separator'`, or a `heading`.

| Field | What it does |
| --- | --- |
| `onSelect` | Runs when it is chosen. |
| `icon`, `hint` | An icon before the label, and a shortcut after it. |
| `checked` | Makes it a check. Choosing it leaves the menu open. |
| `radio` | With `checked`, one of a group. Choosing it closes the menu. |
| `items` | Opens a submenu. |
| `danger`, `disabled` | Marks it as dangerous, or turns it off. |

::props LiquidMenu

## Accessibility

- Arrow keys, Home and End move through it. Typing jumps to a row by its first letters.
- The right arrow opens a submenu and the left arrow closes it.
- Escape closes it and puts focus back on the button.
- It flips to the other side when there is no room below.
