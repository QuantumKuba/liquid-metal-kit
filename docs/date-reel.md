# Date reel

Date and time on wheels that turn like a drum, under a band of metal.

```tsx
import { useState } from 'react';
import { LiquidDateReel } from 'liquid-metal-kit';

export default function Reminder() {
  const [when, setWhen] = useState('2027-03-14T09:30');
  return <LiquidDateReel label="Remind me" mode="datetime" value={when} onChange={setWhen} years={[2026, 2032]} />;
}
```

## When to use it

- Reminders, alarms and bookings.
- Birthdays, where a calendar means many presses.

Not for:

- Dates picked by the day of the week, or a range of days. The kit has no calendar.
- Typing a known date quickly. Use an [Input](https://quantumkuba.github.io/liquid-metal-kit/docs/input.md).

## Install

```bash
npm install liquid-metal-kit
```

## Usage

```tsx
import { LiquidDateReel } from 'liquid-metal-kit';

<LiquidDateReel label="Remind me" mode="datetime" value={when} onChange={setWhen} years={[2024, 2030]} />
```

## Motion

The wheels scroll and snap like a list, with rows that turn away at the edges. The band over them swells with their speed and tightens when they stop.

## Values

The value is a string, so it is easy to store and to send.

| `mode` | Value |
| --- | --- |
| `date` | `2027-03-14` |
| `time` | `09:30` |
| `datetime` | `2027-03-14T09:30` |

Hours run from 0 to 23. If a month has fewer days than the one before, the day moves back to its last.

## Props

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | `YYYY-MM-DD`, `HH:MM`, or both joined by `T`, to match `mode`. |
| `onChange` (required) | `(value: string) => void` |  | Called with the new value. |
| `label` (required) | `string` |  | Accessible name. |
| `mode` | `'date' \| 'time' \| 'datetime'` | `'date'` | Which wheels it shows. |
| `years` | `readonly [number, number]` |  | First and last year offered. |
| `minuteStep` | `1 \| 5 \| 10 \| 15 \| 30` | `5` | Minutes between two entries. |
| `locale` | `string` | `'en-GB'` | Language of the month names. |
| `name` | `string` |  | Submits the value under this name. |
| `material` | `'silver' \| 'graphite' \| 'chromatic' \| 'gold' \| LiquidMaterial` |  | A metal of its own, in place of the one from the surrounding `LiquidTheme`. |
| `className` | `string` |  | Class of the outer element. |
| `style` | `CSSProperties` |  | Style of the outer element. |

## Accessibility

- Each wheel is a `spinbutton` with its own name, such as Day or Month, and says its value.
- Up and Down move by one, Page Up and Page Down by five, Home and End to the ends.
- The names of the months follow `locale`. The names of the wheels are in English.
