---
title: Popover
component: LiquidPopover
description: A small surface that grows out of its button, for a few words or a field.
also: tooltip, flyout, hover card, dropdown
---
::preview popover

:::use
- A short form, such as a note or an invite.
- Details about the thing it opens from.
:::not
- A list of actions. Use a [Menu](menu).
- A decision that has to be made now. Use a [Dialog](dialog).
:::end

::install
::usage LiquidPopover

## Motion

A drop leaves the button and swells into the panel. The neck between them holds until the panel is almost there, then snaps.

## Closing it

Pass a function as the child and it receives `close`. A press outside and Escape close it too.

::props LiquidPopover

## Accessibility

- It is a `dialog` named by `label`.
- Focus moves into it, Tab stays inside, and closing puts focus back on the button.
- Put `data-autofocus` on what should get focus first.
