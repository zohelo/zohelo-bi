# Data explorer and the ask box

## BI-98 The whole view is the address `observed`
- Given any explorer view
- When it is linked, refreshed or reached with Back
- Then measures (1 to 6), sources, level, areas, members, window, calendar level, chart, look and settings, wells, compare mode, base year, filters, hierarchy and view mode are restored; every part is validated against the catalogue and old link forms still open

Evidence: explore/exploreState.ts, explore/links.ts.

## BI-99 Blank explorer `observed`
- Given no measure chosen
- When the explorer opens
- Then it shows the field list, wells and catalogue panel, what is needed and five example views; fields can be placed before a measure

Evidence: pages/Explore.tsx.

## BI-100 Sensible defaults `observed`
- Given a new selection
- When it is normalised
- Then window 10 years, Poland (plus EU-27 where all have it) or the three largest voivodeships, the best fitting chart, automatic wells, and index or panels when units differ

Evidence: exploreState.ts, layout.ts.

## BI-101 Field list and placement `observed`
- Given measures by topic, calendar, geography and breakdowns
- When a field is added by +, menu or drag
- Then it goes to the sensible well or is refused with the reason; all three ways agree; removing a dimension makes it a filter

Evidence: explore/FieldList.tsx, Wells.tsx, place.ts, model.ts.

## BI-102 Chart kinds and wells `observed`
- Given the selection
- When a chart kind is picked
- Then 37 kinds in standard, IBCS, variance and editorial families name their wells, caps and required fields; a kind that cannot be drawn from the measures is unavailable with the reason, one with empty wells says what it needs; up to 3 are recommended

Evidence: explore/kinds.ts, layout.ts, Wells.tsx.

## BI-103 Wrong charts are not drawn `observed`
- Given parts that do not add up, a line over categories, a Pareto or bridge over time, different units on one axis
- When that layout is chosen
- Then the chart is not drawn or the well says why and what to choose instead

Evidence: explore/layout.ts.

## BI-104 Calendar levels and complete periods `observed`
- Given measures of finer frequency than shown
- When they are aggregated
- Then the value is the mean of complete periods only, a note says so, and mixed frequencies are noted

Evidence: explore/view.ts, transform.ts, model.ts.

## BI-105 Index to a base year `observed`
- Given measures in different units, not rates
- When index is chosen
- Then values are base year = 100; a series without a positive base value is left out with a note

Evidence: explore/transform.ts, view.ts.

## BI-106 Unit and frequency differences are noted `observed`
- Given series of one measure in different units or frequencies
- When the view is built
- Then a note says so

Evidence: explore/view.ts.

## BI-107 What the canvas shows `observed`
- Given a ready view
- When it is drawn
- Then a business title or finding, subtitle (unit, frequency, filters, counts, caps), draft mark, chart or small multiples or matrix, legend, notes, source with register and licence, data date, and a spoken summary

Evidence: explore/view.ts, pages/Explore.tsx, findings.ts, MatrixTable.tsx, ui.tsx.

## BI-108 Too large queries are stopped `observed`
- Given a selection needing more than 96 series requests
- When it is made
- Then nothing is fetched and the reader is asked to narrow it

Evidence: explore/view.ts, useExploreData.ts.

## BI-109 Previous-year comparisons `observed`
- Given IBCS, variance or bridge kinds
- When they are drawn
- Then each period or category is compared with the same one a year earlier; with less than two years the kind is unavailable or says to widen the period

Evidence: explore/view.ts.

## BI-110 Looks and settings `observed`
- Given line, column, bar, area or combo charts
- When a look or setting is chosen
- Then the look strip and settings pane change drawing and layout, lock what the data cannot support with the reason, fall back to a usable look with a note, and can be reset; top-N never sums non-additive rest

Evidence: explore/looks.ts, LookBar.tsx, LookGlyph.tsx, variants.ts, questions.ts.

## BI-111 Rule-based suggestions `observed`
- Given fields in the wells
- When the chart is ready
- Then up to 3 other looks are offered, one per business question, each with its reason

Evidence: explore/suggest.ts, questions.ts.

## BI-112 Period, area, member and compare choosers `observed`
- Given a filter or well chip
- When it is opened
- Then period, areas, levels, members, compare mode and drill-down can be set

Evidence: explore/pops.tsx, Wells.tsx.

## BI-113 Undo, redo and clear `observed`
- Given edits of a view
- When the reader uses the buttons or Ctrl+Z, Ctrl+Shift+Z, Ctrl+Y
- Then up to 50 steps are undone or redone; switching chart and back restores the selection

Evidence: pages/Explore.tsx.

## BI-114 Catalogue panel `observed`
- Given the right panel
- When nothing or something is selected
- Then it browses the catalogue, or describes the chosen measures with licence and up to 4 related ones to add

Evidence: explore/CataloguePanel.tsx.

## BI-115 Explorer exports `observed`
- Given a ready view
- When the reader exports
- Then CSV and XLSX carry title, measures, sources, licence, data version, date, address, notes and every observation; formula-like text is defused; also copy for Excel, pivot, PNG, SVG and one PowerPoint slide

Evidence: explore/csv.ts, exportView.ts, pages/Explore.tsx.

## BI-116 View mode `observed`
- Given mode=view
- When the page opens
- Then the chart alone is shown with "edit view" and downloads

Evidence: pages/Explore.tsx.

## BI-117 Rule-based view builder `observed`
- Given a request in Polish or English
- When it is parsed (first 300 characters)
- Then indicators, areas, cities, level, period, chart and intent are recognised by word stems; the answer is an explorer view, indicator page, dashboard, guide page or a catalogue search, with how it was understood, confidence and up to 3 other matches; every link is one the pages can parse; no server or model is used

Evidence: ai/intent.ts, ai/AskResult.tsx, docs/ai-view-builder.md.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/src/tpl/explore/exploreState.ts` | BI-98, BI-100 |
| `apps/portal/src/tpl/explore/links.ts` | BI-98 |
| `apps/portal/src/tpl/pages/Explore.tsx` | BI-99, BI-107, BI-113, BI-116, BI-115 |
| `apps/portal/src/tpl/explore/{FieldList,Wells}.tsx` | BI-101, BI-102, BI-112 |
| `apps/portal/src/tpl/explore/place.ts` | BI-101 |
| `apps/portal/src/tpl/explore/model.ts` | BI-101, BI-104 |
| `apps/portal/src/tpl/explore/kinds.ts` | BI-102 |
| `apps/portal/src/tpl/explore/layout.ts` | BI-102, BI-103, BI-100 |
| `apps/portal/src/tpl/explore/view.ts` | BI-104, BI-105, BI-106, BI-107, BI-108, BI-109 |
| `apps/portal/src/tpl/explore/transform.ts` | BI-104, BI-105 |
| `apps/portal/src/tpl/explore/useExploreData.ts` | BI-108, BI-107 |
| `apps/portal/src/tpl/explore/{findings.ts,MatrixTable.tsx,ui.tsx}` | BI-107 |
| `apps/portal/src/tpl/explore/{looks.ts,LookBar.tsx,LookGlyph.tsx,variants.ts}` | BI-110 |
| `apps/portal/src/tpl/explore/{suggest,questions}.ts` | BI-111 |
| `apps/portal/src/tpl/explore/{pops,PopButton,Popover}.tsx` | BI-112, BI-57 |
| `apps/portal/src/tpl/explore/CataloguePanel.tsx` | BI-114 |
| `apps/portal/src/tpl/explore/{csv,exportView}.ts` | BI-115 |
| `apps/portal/src/tpl/ai/{intent.ts,AskResult.tsx}` | BI-117 |
| `apps/portal/src/tpl/explore/*.css` | BI-203 |
