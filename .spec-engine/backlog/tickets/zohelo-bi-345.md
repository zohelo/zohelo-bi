## Goal
Make bi's copies of the contract v2 schemas and fixtures equal to the current zohelo-data files.

## Requirements
- BI-29
- BI-28

## Files to change
- packages/semantic/schemas/v2/catalog.schema.json
- packages/semantic/schemas/v2/status.schema.json
- packages/semantic/schemas/v2/briefs.schema.json
- packages/semantic/schemas/v2/SOURCE.md
- packages/semantic/fixtures/v2/catalog.json
- packages/semantic/fixtures/v2/status.json
- packages/semantic/fixtures/v2/SOURCE.md
- packages/semantic/src/published.ts
- packages/semantic/src/publishedV2.test.ts

## New files
- none

## Scenarios
- S-BI-29-1 | Given the current zohelo-data main | When each schema and fixture under packages/semantic is compared with the producer file | Then every pair is byte equal and SOURCE.md names the commit copied from
- S-BI-28-1 | Given the new catalog fixture with symbol_en on a unit and the status fixture with late on a source | When the validators run | Then both pass and the types declare the new fields

## Severity
none

## Blocked by
- none

## Context
Replaces the old scope (six v1 KPIs, feed, geo): the portal moved to contract v2 (PR #364) and reads v1 only on routes it does not call. The v2 catalog, status and briefs schemas and two fixtures are behind the producer. Extra fields are allowed by the schemas, so nothing is broken today.

## Steps
1. Copy the three schemas and two fixtures byte for byte from zohelo-data main (warehouse/published/schemas/v2 and fixtures/v2).
2. Set both SOURCE.md files to that commit.
3. Add the new optional fields to the v2 types in published.ts.
4. Assert the new fields in publishedV2.test.ts.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0
- `cmp` of each copied file against zohelo-data main prints nothing

## Out of scope
- The v1 fixtures
- New routes for status.json or briefs.json
- Showing the new fields in the portal
