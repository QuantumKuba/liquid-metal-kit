---
title: Search
component: LiquidSearch
description: A search field whose magnifying glass sheds a drop that becomes the caret.
also: magnifier, command palette, find, autocomplete
---
::preview search

:::use
- Searching a list, a page or a whole app.
- Results that take a moment, with `searching`.
:::not
- Filtering the options of one field. [Select](select) has a filter of its own.
- Any other text. Use an [Input](input).
:::end

::install
::usage LiquidSearch

## Motion

When you step in, the glass lets go of a drop that lands in the text and stands up as the caret. Each letter makes the rim gather towards it. While `searching`, the handle curls in and orbits the lens, and when the results are in, a small wave runs along the frame.

Text written from right to left keeps the caret of the browser.

::props LiquidSearch

## Accessibility

- It is a `search` landmark with a search box inside, both named by `label`.
- Enter runs `onSearch`, and Escape clears the field.
- It is marked busy while it searches. Announce the results yourself, for example with `aria-live`.
