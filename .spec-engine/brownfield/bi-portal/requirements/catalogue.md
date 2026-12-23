# Catalogue and indicator page

## BI-70 Catalogue list `observed`
- Given the catalogue page
- When it opens
- Then it states totals and lists 50 indicators at a time with a five-year trend, latest value, coverage and sources, loading data only for rows on screen

Evidence: pages/Catalogue.tsx.

## BI-71 Search and filters live in the address `observed`
- Given search text and filters (domain, area, frequency, source, coverage) and a sort
- When they change
- Then the list, the option counts and the address follow; the default sort is relevance when searching and newest otherwise; choosing a domain drops an area outside it; an empty result offers to clear

Evidence: pages/Catalogue.tsx, explore/catalogueState.ts, explore/Listbox.tsx.

## BI-72 Search matching `observed`
- Given a query
- When indicators are matched
- Then accents are folded, every word must match, name matches rank above domain, source, unit and key

Evidence: explore/search.ts.

## BI-73 Indicator facts `observed`
- Given /kpi/<key> of a catalogued indicator
- When it opens
- Then it shows facts, draft mark, status current or preliminary, the latest reading with change, year change, peak, EU rank, target band, flags, source, load and next release dates, and the history of Poland with a title stating the finding

Evidence: pages/Indicator.tsx.

## BI-74 Inflation target band `observed`
- Given a consumer price rate in per cent
- When it is charted
- Then the 1.5 to 3.5 band is drawn and the reading is placed against it

Evidence: explore/indicatorInfo.ts.

## BI-75 Comparisons on the indicator page `observed`
- Given an indicator with EU countries, voivodeships, breakdowns (first two) or several sources
- When the page opens
- Then it adds an EU ranking with the EU-27 reference, a voivodeship map and ranking, ten-year breakdown lines and a table of sources, each only when the data exist

Evidence: pages/Indicator.tsx, explore/charts.ts.

## BI-76 Other sources compared honestly `observed`
- Given an indicator with several sources
- When the source table is shown
- Then each source keeps its own unit and frequency and a spread is shown only when both agree

Evidence: explore/sources.ts.

## BI-77 Methodology, licence and citation `observed`
- Given an indicator page
- When the reader reads the end of it
- Then datasets, measure, coverage, breakdowns, licences with links, a copyable citation with access date and address, and up to 4 related indicators are shown

Evidence: pages/Indicator.tsx, explore/indicatorInfo.ts, explore/actions.tsx.

## BI-78 Unknown indicator `observed`
- Given a key not in the catalogue
- When the page opens
- Then it says no data and offers a search, the catalogue, home and suggestions

Evidence: pages/Indicator.tsx.

## BI-79 Indicator helpers `observed`
- Given any indicator
- When coverage, periods and groups are described
- Then they come from the catalogue: coverage (Poland, voivodeships, EU), year range, frequency, unit and dashboard path

Evidence: explore/kpiInfo.ts.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/src/tpl/pages/Catalogue.tsx` | BI-70, BI-71 |
| `apps/portal/src/tpl/explore/catalogueState.ts` | BI-71 |
| `apps/portal/src/tpl/explore/search.ts` | BI-72 |
| `apps/portal/src/tpl/explore/Listbox.tsx` | BI-71 |
| `apps/portal/src/tpl/pages/Indicator.tsx` | BI-73, BI-75, BI-77, BI-78 |
| `apps/portal/src/tpl/explore/indicatorInfo.ts` | BI-74, BI-77 |
| `apps/portal/src/tpl/explore/charts.ts` | BI-75 |
| `apps/portal/src/tpl/explore/sources.ts` | BI-76 |
| `apps/portal/src/tpl/explore/kpiInfo.ts` | BI-79 |
| `apps/portal/src/tpl/explore/actions.tsx` | BI-77 |
| `apps/portal/src/tpl/explore/fetch.ts` | BI-75 |
