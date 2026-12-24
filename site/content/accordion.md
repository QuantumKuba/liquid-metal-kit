---
title: Accordion
component: LiquidAccordion
description: Rows in one body of metal. The one you open pulls away from its neighbours.
also: collapse, disclosure, expand, FAQ, details
---
::preview accordion tall

:::use
- Questions and answers.
- Details that only some people need.
:::not
- Text everyone should read. Show it.
- Steps that go in order.
:::end

::install
::usage LiquidAccordion

## Motion

Opening a row makes it part from the rows around it. The metal between them stretches into sticky necks, which let go one after the other. Closing it lets them flow back together.

::props LiquidAccordion

One body of metal holds up to 12 items. For more, use several accordions.

## Accessibility

- Each title is a button inside a heading, and says whether it is open.
- What is closed cannot be reached with Tab.
