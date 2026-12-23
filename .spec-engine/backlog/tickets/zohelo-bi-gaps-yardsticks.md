## Goal
Compare periods by date, not by position, in scorecard measures and yearly change columns.

## Requirements
- BI-93
- BI-92

## Files to change
- packages/semantic/src/yardsticks.ts
- packages/semantic/src/yardsticks.test.ts
- apps/portal/src/tpl/dashboard/build.ts
- apps/portal/src/tpl/dashboard/build.test.ts

## New files
- none

## Scenarios
- S-BI-93-1 | Given a monthly series with one month missing in the last year | When change1y is measured | Then the value is compared with the same month one year earlier
- S-BI-93-2 | Given a series with no value in the comparison period | When a change measure is computed | Then the result is empty and the verdict is none
- S-BI-93-3 | Given a series with a month missing inside the last 12 | When avg12m is measured | Then the result is empty
- S-BI-93-4 | Given a level series with one incomplete year | When a yearly change column card is built | Then the year after the gap shows no change instead of a two-year change

## Severity
wrong-numbers

## Blocked by
- none

## Context
measureValue removes empty points and then counts positions back; the columns card does the same with complete years. A gap moves the comparison to the wrong period and can flip a verdict against an official threshold.

## Steps
1. In measureValue find the comparison period by its label (same month or quarter, N years earlier).
2. For averages require every period of the window.
3. In the columns card compare only consecutive years.
4. Add the four cases to the tests.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0

## Out of scope
- Interpolating missing values
- Changing thresholds
