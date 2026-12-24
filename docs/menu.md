# Menu

Actions, checks, choices and submenus that well out of one button.

```tsx
import { useState } from 'react';
import { LiquidMenu } from 'liquid-metal-kit';

export default function Options() {
  const [autosave, setAutosave] = useState(true);
  const [sort, setSort] = useState('newest');
  return (
    <LiquidMenu trigger="Options" label="Options" items={[
      { label: 'Copy link', hint: '⌘C' },
      { label: 'Share', items: [{ label: 'As a page' }, { label: 'As a file' }] },
      'separator',
      { label: 'Autosave', checked: autosave, onSelect: () => setAutosave(!autosave) },
      { heading: 'Sort by' },
      { label: 'Newest', radio: true, checked: sort === 'newest', onSelect: () => setSort('newest') },
      { label: 'Name', radio: true, checked: sort === 'name', onSelect: () => setSort('name') },
      'separator',
      { label: 'Delete', danger: true },
    ]} />
  );
}
```

## When to use it

- Actions that do not all fit on the page.
- Settings you turn on and off in passing.
- Choosing a sort order, with `radio` items.

Not for:

- Choosing a value in a form. Use a [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md).
- Text, fields or anything that is not a list. Use a [Popover](https://quantumkuba.github.io/liquid-metal-kit/docs/popover.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidMenu } from 'liquid-metal-kit';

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

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` (required) | `LiquidMenuEntry[]` |  | The entries. |
| `label` (required) | `string` |  | Accessible name of the menu. |
| `trigger` | `ReactNode` |  | Label of the button that opens it. |
| `side` | `'bottom' \| 'top'` | `'bottom'` | Which side it opens on, or comes from. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | How it lines up with that side. |
| `button` | `Omit<LiquidButtonProps, 'children' \| 'onClick'>` |  | Props for the button that opens it. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

## Accessibility

- Arrow keys, Home and End move through it. Typing jumps to a row by its first letters.
- The right arrow opens a submenu and the left arrow closes it.
- Escape closes it and puts focus back on the button.
- It flips to the other side when there is no room below.
