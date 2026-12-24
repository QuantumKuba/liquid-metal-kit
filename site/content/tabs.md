---
title: Tabs
component: LiquidTabs
description: Pick one of a few. The metal frame stretches, necks and pulls itself across.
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

The front of the frame reaches the new choice first. The back lets go later, so for a moment the two are joined by a thin neck of metal. The further it has to go, the thinner it gets.

::props LiquidTabs

## Accessibility

- It is a `radiogroup`: one stop for Tab, and the arrow keys change the choice.
- It chooses a value and does not show or hide anything. Render the matching content yourself.
