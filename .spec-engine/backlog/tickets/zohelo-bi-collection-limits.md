## Goal
Stop collections being dropped without the reader knowing.

## Requirements
- BI-120
- BI-119

## Files to change
- apps/portal/src/collections.ts
- apps/portal/src/collections.test.ts
- apps/portal/src/tpl/pages/Collection.tsx
- apps/portal/src/tpl/pages/Explore.tsx

## New files
- none

## Scenarios
- S-BI-120-1 | Given 20 collections | When a new one is asked for | Then none is removed and the reader is told the limit is reached
- S-BI-120-2 | Given a collection with 30 views | When another view is added | Then the message says the collection is full, not that the view is already there

## Severity
data-loss

## Blocked by
- none

## Context
createCollection cuts the list to 20, silently deleting the oldest collection and its titles and comments. A full collection reports "already in collection".

## Steps
1. Make createCollection return no new collection when the limit is reached.
2. Show a Polish and English message in both places that create a collection.
3. Tell "full" apart from "already there" when pinning.
4. Add tests.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0
- `cd apps/portal && VITE_DATA_MODE=dummy npx vite build`, then `bun run test:ui` from the root passes

## Out of scope
- Changing the limits
- Saved views (the 50 limit)
- Accounts or server storage
