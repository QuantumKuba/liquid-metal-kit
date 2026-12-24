---
title: Tab bar
component: LiquidTabBar
description: The main sections of an app in a floating bar, with a slug of metal under the current one.
also: bottom navigation, navigation, dock, mobile
---
::preview tab-bar

:::use
- Three to five main sections, above all on a phone.
:::not
- Views within one page. Use [Tabs](tabs).
- Actions. Use a [Button group](button-group).
:::end

::install
::usage LiquidTabBar

## Motion

The slug pulls itself across to the new section, thinning in the middle on the way.

## With a router

Give the items an `href` and they become links. Keep `value` in step with the current address.

::props LiquidTabBar

## Accessibility

- It is a `nav` named by `label`, and the current item is marked as the current page.
- Each item is an ordinary button, or a link when it has an `href`.
