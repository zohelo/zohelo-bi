## Goal
Refuse a time analysis on a series with a missing period inside it.

## Requirements
- BI-134
- BI-133

## Files to change
- apps/portal/src/tpl/analysis/recipes.ts
- apps/portal/src/tpl/analysis/recipes.test.ts

## New files
- none

## Scenarios
- S-BI-134-1 | Given a monthly series with one empty month in the middle | When trend, seasonality or forecast is run | Then no number is shown and the reason names the first missing period
- S-BI-134-2 | Given two series where one has an inner gap | When relation is run | Then no number is shown and the reason names the series and period
- S-BI-134-3 | Given a series with empty periods only at its ends | When any recipe is run | Then the analysis runs as today

## Severity
wrong-numbers

## Blocked by
- none

## Context
clean() drops empty points and the statistics then work by position: seasons shift by one month and year-on-year changes compare the wrong periods, with only a count of left-out periods as warning.

## Steps
1. Add a check that consecutive kept periods follow each other (nextPeriod).
2. Return ok: false with a Polish and English reason in the trend, season, forecast and relation recipes.
3. Add tests.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0
- `cd apps/portal && VITE_DATA_MODE=dummy npx vite build`, then `bun run test:ui` from the root passes

## Out of scope
- Filling gaps
- Convergence (already uses common periods)
