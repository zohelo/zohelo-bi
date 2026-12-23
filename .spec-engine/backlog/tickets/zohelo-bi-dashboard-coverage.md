## Goal
Report in every check how much of each dashboard has published data.

## Requirements
- BI-96
- BI-212

## Files to change
- ops/live-screens.mjs

## New files
- ops/dashboard-coverage.mjs
- ops/dashboard-coverage.test.ts

## Scenarios
- S-BI-96-1 | Given the published catalogue and the dashboard files | When the live screenshot step runs | Then the summary lists for each dashboard the tiles and cards with a published indicator and the totals
- S-BI-96-2 | Given a dashboard with no published indicator | When the step runs | Then it is listed with 0 and the check does not fail

## Severity
none

## Blocked by
- none

## Context
check-dashboards validates keys against the sample catalogue only. By zohelo-data's v2 map on 23 Dec 2026 at most 78 of the 284 indicator keys named by dashboards can be published, and 153 of 458 cards; transport and state have none. live-screens already reads the live catalogue.

## Steps
1. Write a pure function: dashboards plus catalogue in, counts per file out.
2. Call it from live-screens.mjs and add the table to summary.json and the step summary.
3. Add a test with a two-KPI catalogue.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0
- The check run summary of the pull request shows the table

## Out of scope
- Failing the build on low coverage
- Hiding cards (see questions.md Q1)
