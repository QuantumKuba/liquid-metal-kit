# Accordion

Rows in one body of metal. The one you open pulls away from its neighbours.

```tsx
import { LiquidAccordion } from 'liquid-metal-kit';

export default function Questions() {
  return (
    <LiquidAccordion style={{ width: 'min(480px, 100%)' }} items={[
      { title: 'When does it arrive?', content: 'Two to four working days after you order.' },
      { title: 'Can I send it back?', content: 'Yes, for 30 days, in the box it came in.' },
      { title: 'Where do you ship?', content: 'Anywhere in the European Union.' },
    ]} />
  );
}
```

## When to use it

- Questions and answers.
- Details that only some people need.

Not for:

- Text everyone should read. Show it.
- Steps that go in order.

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidAccordion } from 'liquid-metal-kit';

<LiquidAccordion defaultOpen={[0]} items={[
  { title: 'What gets saved', content: 'Everything on the page.' },
  { title: 'Who can see it', content: 'Only you.' },
]} />
```

## Motion

Opening a row makes it part from the rows around it. The metal between them stretches into sticky necks, which let go one after the other. Closing it lets them flow back together.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` (required) | `ReadonlyArray<{ title: ReactNode; content: ReactNode; disabled?: boolean }>` |  | Up to 12 items share one body of metal. |
| `multiple` | `boolean` | `false` | Several may be open at once. |
| `defaultOpen` | `readonly number[]` | `[]` | Rows that start open, counted from 0. |
| `radius` | `number` | `14` | Corner radius, CSS px. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |

`LiquidAccordion` also passes on every other attribute of a `<div>`.

One body of metal holds up to 12 items. For more, use several accordions.

## Accessibility

- Each title is a button inside a heading, and says whether it is open.
- What is closed cannot be reached with Tab.
