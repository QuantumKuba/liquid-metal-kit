---
title: Dialog
component: LiquidDialog
description: A pane that wells up from what was pressed, over a dimmed page.
also: modal, alert, confirm, sheet, drawer, overlay
---
::preview dialog

:::use
- A short task that needs full attention, such as a new name.
- A question that must be answered, with `alert`.
:::not
- Good news. Use a [Toast](toast).
- A quick extra beside a button. Use a [Popover](popover).
- Long forms. Give them a page.
:::end

::install
::usage LiquidDialog

## Motion

It grows from the edge nearest to what you pressed, as a drop that spreads into the pane. Closing it draws the metal back the same way.

## When it must be answered

With `alert`, pressing outside does nothing. Name what will happen in the title, and let the buttons say what they do.

::preview dialog-alert

::props LiquidDialog

## Accessibility

- It is the browser's own modal `dialog`, so the page behind it is out of reach.
- The title names it, and `alert` makes it an `alertdialog`.
- Escape closes it, also with `alert`. Focus goes back to what opened it.
