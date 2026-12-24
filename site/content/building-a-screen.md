---
title: Building a screen
description: How the parts fit together in a real form, and the few habits that keep it calm.
also: layout, form, example, tutorial
---
::preview screen tall

## Fields are controlled

Pass the value and a function that receives the new one. You get the value itself, not an event.

```tsx
const [email, setEmail] = useState('');

<LiquidInput label="Email" value={email} onChange={setEmail} />
```

## Labels are required

Where a part has a `label`, TypeScript asks you for it. It is the name a screen reader says. A button with only an icon needs an `aria-label`.

## Let buttons do the waiting

Return a promise from `onClick`, `onAction` or `onConfirm`. The part stays busy and ignores further presses until it settles, so you need no loading state of your own.

## Give big surfaces a height

[Wave](wave), [Drops](drops) and the effects fill the box you give them. Without a height there is nothing to fill.

## Which part to use

| Need | Use |
| --- | --- |
| Press to do something | [Button](button) |
| One important action that takes time | [Action button](action-button) |
| A dangerous action | [Slide to confirm](slide-to-confirm), or a [Dialog](dialog) with `alert` |
| A few related actions | [Button group](button-group) |
| Many actions, or settings behind a button | [Menu](menu) |
| Pick one of 2 to 5 | [Tabs](tabs) |
| Pick one from a longer list | [Select](select) |
| The main sections of an app | [Tab bar](tab-bar) |
| Say that something happened | [Toast](toast) |
| Show how far along it is | [Progress ring](progress) or [Progress bar](bar) |
| Change one view into another | [Wave](wave) |
| Change the whole page | [Page turn](page-turn) |
