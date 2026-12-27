---
title: Tabs
component: LiquidTabs
description: Pick one of a few. The metal frame pulls itself across, and you can hold it and drag it there yourself.
also: segmented control, toggle group, radio, pills
---
::preview tabs

:::use
- Two to five choices that should all be in view.
- Switching how the same thing is shown, such as day, week and month.
:::not
- The main sections of an app. Use a [Tab bar](tab-bar).
- More than five, or long names. Use a [Select](select).
:::end

::install
::usage LiquidTabs

## Motion

The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets. On its way it lifts a little, and sets down when it arrives.

## Hold and drag

Press the frame and hold: it lifts, thickens and the label under it grows. Drag it along and it follows the finger, with its tail stretching behind. Let go and it settles on the nearest choice. Holding another choice for a moment brings the frame over to it first. A quick click still works as ever.

::preview tabs-count

## Icons and sizes

An option may have an `icon`. `size` sets the height of the options; leave it out and your own CSS decides.

::preview tabs-icons

## Stacked

`orientation="vertical"` stacks the choices, and the frame is dragged up and down. With `name` the value is submitted with a form.

::preview tabs-vertical

::props LiquidTabs

## Accessibility

- It is a `radiogroup`: one stop for Tab, and the arrow keys change the choice.
- Dragging is an extra for a pointer. Everything it does, a click or an arrow key does too.
- It chooses a value and does not show or hide anything. Render the matching content yourself.
