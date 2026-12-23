## Goal
Make featured home cards open the areas they name.

## Requirements
- BI-64
- BI-63

## Files to change
- apps/portal/src/tpl/pages/ForYou.tsx

## New files
- apps/portal/src/tpl/pages/ForYou.test.ts

## Scenarios
- S-BI-64-1 | Given the card "Wages in the largest voivodeships" | When it is opened | Then the explorer is at voivodeship level with PL-14, PL-24, PL-12, PL-30 and PL-02
- S-BI-64-2 | Given the card "GDP growth against the EU" | When it is opened | Then the explorer is at country level with PL, EU27, DE and CZ

## Severity
blocked-task

## Blocked by
- none

## Context
The level is chosen with areas.some(a => a.length === 4). Voivodeship keys are 5 characters (PL-14) and EU27 is 4, so both cases are wrong.

## Steps
1. Move the card link into an exported function.
2. Choose voivodeship level when an area starts with "PL-".
3. Test both cards through parseExplore.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0

## Out of scope
- Changing which views are featured
