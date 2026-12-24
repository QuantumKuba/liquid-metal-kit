---
title: Date reel
component: LiquidDateReel
description: Date and time on wheels that turn like a drum, under a band of metal.
also: date picker, time picker, calendar, datepicker, wheel
---
::preview date-reel

:::use
- Reminders, alarms and bookings.
- Birthdays, where a calendar means many presses.
:::not
- Dates picked by the day of the week, or a range of days. The kit has no calendar.
- Typing a known date quickly. Use an [Input](input).
:::end

::install
::usage LiquidDateReel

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

::props LiquidDateReel

## Accessibility

- Each wheel is a `spinbutton` with its own name, such as Day or Month, and says its value.
- Up and Down move by one, Page Up and Page Down by five, Home and End to the ends.
- The names of the months follow `locale`. The names of the wheels are in English.
