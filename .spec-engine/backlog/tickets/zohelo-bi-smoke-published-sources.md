## Goal
Make the smoke test read the published files for every source the portal shows.

## Requirements
- BI-211
- BI-210

## Files to change
- ops/smoke.sh
- .github/workflows/check.yml
- .github/workflows/deploy.yml

## New files
- none

## Scenarios
- S-BI-211-1 | Given a published catalogue with KPIs from several sources | When the smoke test runs | Then catalog and latest answer 200 with rows and, for each source that is first for some KPI, one series file answers 200 with rows
- S-BI-211-2 | Given a listed KPI whose series file fails validation | When the smoke test runs | Then it fails and names the source and KPI

## Severity
none

## Blocked by
- none

## Context
Covers the "bi smoke covers it" line of the five source release issues (#40 to #44). Today only the Gold measure catalogue is checked. pages-dev.sh already passes the read key pair when it is set.

## Steps
1. Give the smoke steps of check.yml and deploy.yml the storage endpoint and lakehouse read key, as the accessibility step has.
2. In smoke.sh check published/v2/catalog and latest, then pick one KPI per first source_key and check its series.
3. Print one summary line per source.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0
- The check run shows one smoke line per source

## Out of scope
- Data values
- Sources with nothing published
