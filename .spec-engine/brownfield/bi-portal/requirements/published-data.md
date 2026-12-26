# Query API, contract validators and data providers

The published contract is owned by zohelo-data (docs/published.md). bi validates and shows it and never adds or renames a field.

## BI-02 Production shows only published data `observed`
- Given a KPI that is not published
- When a page shows it
- Then it says "brak danych" / "no data", never a sample number, and a draft KPI is marked "wersja robocza"

Evidence: docs/architecture.md (O37), ops/check-live-build.sh.

## BI-03 The portal reads the published contract `observed`
- Given a published file
- When the API reads it
- Then it is validated against the contract before it is served

Evidence: apps/portal/server/published.ts, packages/semantic.

## BI-17 A production build refuses sample data `observed`
- Given a build for production
- When the data mode is not live
- Then the build fails, and the built output is checked to hold no sample chunk or inlined sample catalogue

Evidence: apps/portal/vite.config.ts, ops/check-live-build.sh.

## BI-18 Sample mode says it is sample `observed`
- Given a local or preview build in sample mode
- When any page is shown
- Then the footer says the data are sample and synthetic, and exports, citations and source lines carry the same note

Evidence: shell/AppShell.tsx, explore/sources.ts, explore/indicatorInfo.ts.

## BI-19 Sample data are deterministic `observed`
- Given sample mode
- When the same KPI, area, source and breakdown are asked twice, over any window
- Then the same values are returned; an unknown key returns no data

Evidence: data/dummy.ts, data/dummyCatalog.ts, data/dummyTopics.ts.

## BI-20 API routes `observed`
- Given a GET under /api
- When the path is catalog, published/catalog, published/kpi/<key>/latest, published/topics, published/v1/review/topics.json or published/v2/(catalog, latest, calendar, kpi/<key>/series)
- Then the matching file is returned as JSON; any other path answers 404; only GET is handled

Evidence: functions/api/[[route]].ts, server/query.ts.

## BI-21 Keys are restricted `observed`
- Given a KPI key in a path
- When it has any character outside a-z, 0-9 and _
- Then the API answers 404 and reads nothing

Evidence: server/query.ts.

## BI-22 Measure catalogue comes from Gold `observed`
- Given GET /api/catalog
- When it is answered
- Then the rows of gold.dim_measure are returned (at most 20000, activated first) from a fixed query with no request input

Evidence: server/query.ts.

## BI-23 Missing file is 404 `observed`
- Given a published file that does not exist, or no published prefix configured
- When it is asked for
- Then the API answers 404 with the reason

Evidence: server/query.ts, server/published.ts.

## BI-24 Errors leak nothing upstream `observed`
- Given a request that fails
- When the status is 500 or more
- Then the body says only "upstream error" (502) or "internal error" (500), the detail goes to the server log, and the error is not cached; 4xx keep their message

Evidence: server/errors.ts, functions/api/[[route]].ts.

## BI-25 Successful answers are cached for one hour `observed`
- Given a successful answer
- When the same address is asked again
- Then it may come from the edge cache; the browser may keep it privately for 3600 s; the portal also keeps each answer for the session and drops failed ones

Evidence: functions/api/[[route]].ts, api.ts.

## BI-26 Contract v1 and v2 prefixes `observed`
- Given the configured published prefix ends in v1 or v2
- When a route needs the other version
- Then the sibling prefix is read, so one variable serves both

Evidence: server/published.ts.

## BI-27 v1 and topics validation `observed`
- Given a v1 file or topics file
- When it is read
- Then required fields and JSON types are checked, extra fields are allowed, topic trend is up, down or flat and every headline link is http or https; a failure names file and JSON path

Evidence: packages/semantic/src/published.ts.

## BI-28 v2 validation reads the copied schemas `observed`
- Given a v2 catalog, latest, series, calendar or status file
- When it is validated
- Then the schema copied from zohelo-data decides (an unsupported schema keyword fails loudly) and a series must have one value per period of its frequency

Evidence: packages/semantic/src/schema.ts, published.ts, schemas/v2.

## BI-29 Contract copies match the producer `inferred`
- Given the schemas and fixtures copied into bi
- When zohelo-data changes its contract
- Then bi holds byte-equal copies of the current files. Not met today: the catalog, status and briefs schemas and the catalog and status fixtures differ

Evidence: packages/semantic/schemas/v2/SOURCE.md, issue #345.

## BI-30 One data interface, two providers `observed`
- Given any page
- When it needs data
- Then it asks the one data entry point for catalogue, series, latest, calendar and topics; configuration picks live or sample; pages never call the API directly

Evidence: data/index.ts, data/types.ts.

## BI-31 Live catalogue mapping `observed`
- Given the v2 catalogue and latest files
- When the portal loads the catalogue
- Then each breakdown gets a "total" member first, a KPI shows the unit of Poland's latest value from the preferred source, published polarity, aggregation, status and next release are kept, and published order stands in for a missing sort

Evidence: data/live.ts.

## BI-32 Series selection `observed`
- Given a series query
- When no source is asked
- Then each area gets its preferred source with data at the KPI's frequency, preferring the first area's unit; asked sources or all sources give one series per source; a source with another frequency is returned only when asked and is marked; a split gives one series per member; empty ends are trimmed and inner gaps kept

Evidence: data/live.ts.

## BI-33 No data is empty, failure is an error `observed`
- Given a KPI missing from the catalogue or a file answering 404
- When series, latest, calendar or topics are asked
- Then the answer is empty (no series, no value, no dates, topics hidden); other failures are shown as errors, except a failed latest-values file: the catalogue then opens without latest values and says nothing

Evidence: data/live.ts, data/topicsReview.ts.

## BI-34 No catalogue, no portal `observed`
- Given the catalogue cannot be read
- When the portal loads
- Then one "Brak danych" alert with the reason replaces the page

Evidence: tpl/TplApp.tsx.

## BI-35 One set of area keys `observed`
- Given any provider or old link
- When an area is named
- Then Poland is PL, voivodeships are PL-02 to PL-32, countries are two letters and the EU is EU27; old keys like PL14 are rewritten

Evidence: data/geographies.ts.

## BI-36 Topic review switch `observed`
- Given an address with ?tematy=przeglad
- When topics are shown
- Then the internal review copy is read for the rest of the session and a banner says so; another value of tematy switches it off

Evidence: data/topicsReview.ts.

## BI-37 Loading keeps the old content and ignores stale answers `observed`
- Given data for a new key is loading
- When an older request answers late
- Then it is ignored

Evidence: components/useData.ts.

## BI-38 Workbook writer `observed`
- Given a table to export as XLSX
- When it is written
- Then a one-sheet workbook with text escaped and non-finite numbers left empty is produced

Evidence: packages/semantic/src/xlsx.ts.

## BI-39 Values of different units are never compared `inferred`
- Given series of one KPI in different units (sources publish differently)
- When a ranking, map, reference line, tile, scorecard or analysis puts them side by side
- Then only one unit is used, or the values are marked as not comparable. Not met today outside the explorer note: the selection falls back to another unit and rankings ignore it

Evidence: data/live.ts selectSeries, explore/charts.ts rankGeos, dashboard/build.ts, pages/Indicator.tsx.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/functions/api/[[route]].ts` | BI-20, BI-24, BI-25, BI-22 |
| `apps/portal/server/query.ts` | BI-20, BI-21, BI-22, BI-23 |
| `apps/portal/server/published.ts` | BI-26, BI-23, BI-08 |
| `apps/portal/server/errors.ts` | BI-24 |
| `apps/portal/src/api.ts` | BI-25 |
| `apps/portal/src/data/index.ts` | BI-30, BI-17 |
| `apps/portal/src/data/types.ts` | BI-30 |
| `apps/portal/src/data/live.ts` | BI-02, BI-31, BI-32, BI-33, BI-39 |
| `apps/portal/src/data/dummy*.ts` | BI-19, BI-18 |
| `apps/portal/src/data/geographies.ts` | BI-35 |
| `apps/portal/src/data/topicsReview.ts` | BI-36 |
| `apps/portal/src/components/useData.ts` | BI-37 |
| `packages/semantic/src/{index,published,schema}.ts` | BI-03, BI-27, BI-28 |
| `packages/semantic/schemas/*` | BI-03, BI-28, BI-29 |
| `packages/semantic/fixtures/*` | BI-29 |
| `packages/semantic/src/xlsx.ts` | BI-38 |
| `apps/portal/vite.config.ts` | BI-17 |
| `apps/portal/vite-yaml.ts` | BI-84 |
