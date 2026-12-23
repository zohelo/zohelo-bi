# Declared dashboards and the dashboards landing

## BI-04 Dashboards are declared, not coded `observed`
- Given a domain dashboard
- When it changes
- Then only its YAML changes, and the check validates it

Evidence: dashboards/domains/*.yaml, ops/check-dashboards.ts.

## BI-80 Thirteen dashboards `observed`
- Given the twelve domains and the national summary
- When the portal is built
- Then each has one file (business, economy, education, environment, finance, health, housing, labour, population, society, state, transport, poland); poland is cross-domain with an overview only; a domain has one page per group

Evidence: dashboards/domains/*.yaml.

## BI-81 File and page structure `observed`
- Given a dashboard file
- When it is validated
- Then schema 3, id equal to file and domain key, bilingual titles and leads, 3 to 5 KPI tiles per page, sections of cards, at most 6 chart cards per section and 18 per page, rows filling 12 columns in allowed patterns; messages are bilingual with file and path

Evidence: packages/semantic/src/dashboardsV3.ts, docs/dashboards.md.

## BI-82 Card types and fit `observed`
- Given a card
- When it is validated against a catalogue
- Then its chart is one of 22 types and suits the indicator (heatmap monthly, pyramid sex and age, maps voivodeship data, parts of a whole only for additive units, contributions in points with at most 7 parts, scatter with a second indicator sharing areas, bullet one unit)

Evidence: dashboardsV3.ts.

## BI-83 Every key exists `observed`
- Given dashboards and yardsticks
- When the check runs
- Then unknown KPI, group, dimension, area or framework, a missing group page, a missing domain file or any other YAML in dashboards/ fails it. It checks against the sample catalogue, not the published one

Evidence: ops/check-dashboards.ts.

## BI-84 YAML is parsed at build time `observed`
- Given a YAML file with a syntax or structure error
- When the portal is built or the module loads
- Then it fails naming the file

Evidence: apps/portal/vite-yaml.ts, dashboard/load.ts, dashboard/yardsticks.ts.

## BI-85 Dashboard page `observed`
- Given /d/<domain>[/<page>]
- When it opens
- Then it shows title, lead, filters, key figures, then sections with section navigation and links to the neighbouring pages that keep the filters; an unknown domain or page says so; the visit is recorded

Evidence: pages/Domain.tsx, dashboard/DashboardView.tsx.

## BI-86 Filters live in the address `observed`
- Given a page's declared filters (area, level, source, dimensions)
- When one is changed
- Then the address changes and every card and tile follows where it applies; unknown values are ignored; a card says which filter does not apply

Evidence: dashboard/FilterBar.tsx, dashboard/state.ts, dashboard/build.ts.

## BI-87 Key figure tiles `observed`
- Given the tiles of a page
- When they are shown
- Then each shows latest value, change, EU-27 or context, source and five-year trend for the page area or Poland; a tile whose indicator is not in the catalogue is not drawn

Evidence: dashboard/KpiRow.tsx.

## BI-88 Card states and title `observed`
- Given a card
- When its data load
- Then the title fills {value} {period} {geo} {top} {bottom} {from} {to} {met} {judged}; time cards offer 1, 5, 10 years or all; loading, error with retry, no data and not-applicable are shown

Evidence: dashboard/DashCard.tsx, dashboard/build.ts.

## BI-89 Cards of unpublished indicators `observed`
- Given a card whose indicator is not published
- When the page opens
- Then it says no data with the indicator key, except cards marked hide_when_absent which are left out; a list card leaves out missing rows and says which

Evidence: dashboard/build.ts, dashboard/DashboardView.tsx.

## BI-90 Data rules per card type `observed`
- Given each card type
- When it is planned
- Then it fetches the areas, members, sources and window that type needs (latest-value types use the last period; maps use voivodeships; rankings keep the highlighted area)

Evidence: dashboard/build.ts.

## BI-91 Too many categories are trimmed `observed`
- Given more lines or categories than a type holds
- When the card is built
- Then the highlighted area plus the most extreme or largest are kept

Evidence: dashboard/build.ts.

## BI-92 Scorecards use official yardsticks `observed`
- Given a scorecard card with a framework (maastricht, mip, social, green)
- When it is built
- Then each row is measured the framework's way (latest, 12-month or 3-year average, 1 or 3-year change), judged against its rule, shown with EU-27 and the source and date of the rule

Evidence: packages/semantic/src/yardsticks.ts, dashboards/yardsticks.yaml.

## BI-93 Time comparisons respect gaps `inferred`
- Given a series with a missing period
- When a yardstick change or average, or a yearly change column, is computed
- Then periods are matched by date and an incomplete comparison is left empty. Not met today: values are matched by position

Evidence: yardsticks.ts measureValue, dashboard/build.ts columns.

## BI-94 Dashboards landing `observed`
- Given /d
- When it opens
- Then it shows what is new (unusual moves, latest data by frequency, coming dates) and a table of topics with headline figure, change, trend, two more figures, counts and data date, led by the national summary

Evidence: pages/Dashboards.tsx.

## BI-95 Unusual moves `observed`
- Given a headline series
- When the latest change is judged
- Then it is listed only when at least 1.5 standard deviations from its 10-year changes and the largest in that direction for at least 6 periods; at most 5; hot topic indicators lead the examples

Evidence: dashboard/whatsNew.ts, pages/Dashboards.tsx.

## BI-96 Live dashboard coverage is visible `inferred`
- Given the published catalogue
- When a change is checked
- Then the check reports how many tiles and cards of each dashboard have published data. Not met today

Evidence: ops/check-dashboards.ts.

## BI-97 Starter generator `observed`
- Given ops/template/gen_dashboards.py
- When it is run by hand
- Then it writes the starter dashboards and sample catalogue inputs, overwriting the files; CI does not run it

Evidence: ops/template/*.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `dashboards/domains/*.yaml` | BI-04, BI-80 |
| `dashboards/yardsticks.yaml` | BI-92 |
| `packages/semantic/src/dashboardsV3.ts` | BI-81, BI-82, BI-83 |
| `packages/semantic/src/yardsticks.ts` | BI-92, BI-93 |
| `ops/check-dashboards.ts` | BI-83, BI-96 |
| `apps/portal/src/tpl/pages/Domain.tsx` | BI-85 |
| `apps/portal/src/tpl/pages/Dashboards.tsx` | BI-94, BI-95 |
| `apps/portal/src/tpl/dashboard/{load,yardsticks}.ts` | BI-84 |
| `apps/portal/src/tpl/dashboard/DashboardView.tsx` | BI-85, BI-89 |
| `apps/portal/src/tpl/dashboard/{FilterBar.tsx,state.ts}` | BI-86 |
| `apps/portal/src/tpl/dashboard/KpiRow.tsx` | BI-87 |
| `apps/portal/src/tpl/dashboard/{DashCard.tsx,build.ts}` | BI-88, BI-90, BI-91, BI-89, BI-93 |
| `apps/portal/src/tpl/dashboard/whatsNew.ts` | BI-95, BI-94 |
| `apps/portal/src/tpl/dashboard/count.ts` | BI-94 |
| `ops/template/*` | BI-97 |
