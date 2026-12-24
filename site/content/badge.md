---
title: Badge
component: LiquidBadge
description: A small label in metal. Longer news can run through it.
also: tag, chip, pill, label, status
---
::preview badge

:::use
- A state or a kind, in one or two words.
- A line of news at the top of a page, with `run`.
:::not
- Something to press. Use a [Button](button).
- A number that changes. Use a [Counter](counter).
:::end

::install
::usage LiquidBadge

## Motion

The metal flows slowly. With `run`, the text passes through and holds still under the pointer.

::props LiquidBadge

## Accessibility

- It is plain text to a screen reader. Text that runs is read once.
- With reduced motion, running text stands still.
