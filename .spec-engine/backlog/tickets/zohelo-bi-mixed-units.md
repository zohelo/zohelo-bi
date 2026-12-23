## Goal
Never compare values of different units in a ranking, map, reference line or tile.

## Requirements
- BI-39
- BI-32
- BI-75

## Files to change
- apps/portal/src/tpl/explore/charts.ts
- apps/portal/src/tpl/pages/Indicator.tsx
- apps/portal/src/tpl/dashboard/build.ts
- apps/portal/src/tpl/dashboard/KpiRow.tsx
- apps/portal/src/tpl/dashboard/build.test.ts
- apps/portal/src/tpl/explore/helpers.test.ts

## New files
- none

## Scenarios
- S-BI-39-1 | Given Poland's value in mln EUR and voivodeship values only in mln PLN | When the indicator page or a dashboard card ranks them | Then Poland's line and the voivodeships are never on one scale: the comparison keeps one unit and names the areas left out
- S-BI-39-2 | Given an EU ranking where one country is published only in another unit | When the ranking is drawn | Then that country is left out and named in the subtitle
- S-BI-39-3 | Given a tile whose EU-27 value has another unit than the area value | When the context line is written | Then the EU-27 value is shown with its own unit

## Severity
wrong-numbers

## Blocked by
- none

## Context
selectSeries falls back to another unit when an area has no series in the first area's unit; rankGeos and the dashboard card builder ignore units, and KpiRow formats the EU-27 value with the KPI's unit. The explorer already notes mixed units.

## Steps
1. Make rankGeos take the unit to keep (Poland's, or the highlighted area's) and return the left-out areas.
2. Apply the same filter to category and multi-line cards in dashboard/build.ts and add a note for left-out areas.
3. Format the EU-27 tile context with eu.unit_key.
4. Add unit tests with two units.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0
- `cd apps/portal && VITE_DATA_MODE=dummy npx vite build`, then `bun run test:ui` from the root passes

## Out of scope
- Converting units
- The explorer
- The analysis page
