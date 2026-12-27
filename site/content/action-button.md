---
title: Action button
component: LiquidActionButton
description: One async action with its stages. The arrow floats beside it as a drop of its own, and melts in when pressed.
also: async button, loading button, submit, promise, spinner
---
::preview action-button

:::use
- The one action a page is there for, such as publish, pay or send.
- An action that opens the next page once it is done.
:::not
- Everyday buttons. Use a [Button](button).
- Something that cannot be undone. Use [Slide to confirm](slide-to-confirm).
:::end

::install
::usage LiquidActionButton

## Motion

The arrow sits a few pixels away and leans out when you come near. On a press it runs into the button and the two become one body. The button draws in to fit its new label, which arrives letter by letter out of a blur, and a bead sets off round the rim from the place the drop went in. When the work succeeds the whole piece swells once and a check draws itself. After `resetAfter` the drop splits off again.

## Split it off yourself

With `resetAfter={0}` the two stay joined after a success. Change `resetKey` and the drop springs out again, ready for the next press.

::preview action-button-pay

## Sizes and icons

`icon` replaces the arrow in the drop.

::preview action-button-sizes

## When it fails

If the promise rejects, the button shows `errorLabel` and can be pressed again. The error goes to `onActionError`.

::preview action-button-error

## Turning the page

Give it `flood` and the page turns once the action has succeeded. Add a `wave` to choose how. [Page turn](page-turn) explains `change`.

```tsx
<LiquidActionButton onAction={load} flood={{ change: () => flushSync(showResults), wave: 'sweep' }}>
  See the results
</LiquidActionButton>
```

::props LiquidActionButton

## Accessibility

- Each stage is announced as its label changes.
- While it works it is marked `aria-busy`, and more presses do nothing.
- The arrow is decoration and hidden from screen readers.
