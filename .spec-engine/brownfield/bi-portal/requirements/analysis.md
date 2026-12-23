# Guided analyses and statistics

## BI-127 Question, data, answer `observed`
- Given /analizy
- When a recipe and indicators are chosen (?r, i, geo, s)
- Then the page shows one sentence, charts with tables, facts, cautions and the method; the choice is in the address; each recipe has an example

Evidence: pages/Analysis.tsx, analysis/recipes.ts.

## BI-128 Trend `observed`
- Given at least 8 observations and two years
- When trend is run
- Then positive levels are fitted on a log scale (yearly rate), rates and balances on a straight line; direction is claimed only at p below 0.05, with confidence, explained share and latest gap

Evidence: analysis/recipes.ts, packages/stats.

## BI-129 Seasonality `observed`
- Given a monthly or quarterly series of two full years
- When season is run
- Then classical additive decomposition gives highest and lowest, strength (0.3 moderate, 0.6 strong) and the adjusted series; annual data are refused

Evidence: recipes.ts, stats decompose.

## BI-130 Forecast `observed`
- Given two years of monthly or quarterly, or eight of annual data
- When forecast is run
- Then damped smoothing and the naive method compete on the past, smoothing is used only when better; an 80% interval, past error and cautions are shown

Evidence: recipes.ts, stats forecast.

## BI-131 Two indicators `observed`
- Given two different indicators of one frequency with a year plus 8 common periods
- When relation is run
- Then year-on-year changes (not levels) are correlated, shifts are tested, a lead is claimed only when clearly stronger, and causation is disclaimed

Evidence: recipes.ts, stats correlation.

## BI-132 Convergence `observed`
- Given at least 5 regions and 5 common years
- When convergence is run
- Then spread per year and, for positive levels, growth against starting level are shown with the small-sample caution

Evidence: recipes.ts, stats dispersion, betaConvergence.

## BI-133 Refusals are explained `observed`
- Given data too short or unsuitable
- When a recipe runs
- Then a plain reason is shown instead of a number

Evidence: recipes.ts.

## BI-134 Gaps do not shift time `inferred`
- Given a series with missing periods inside it
- When seasonality, forecast or relation is run
- Then periods keep their calendar position, or the analysis is refused with the reason. Not met today: gaps are removed and positions shift

Evidence: recipes.ts clean, stats decompose/change.

## BI-135 Statistics are pure and textbook `observed`
- Given numbers
- When @zohelo/stats is used
- Then it computes without dates, UI, dependencies or AI

Evidence: packages/stats/src/index.ts.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/src/tpl/pages/Analysis.tsx` | BI-127 |
| `apps/portal/src/tpl/analysis/recipes.ts` | BI-127, BI-128, BI-129, BI-130, BI-131, BI-132, BI-133, BI-134 |
| `apps/portal/src/tpl/analysis/*.css` | BI-203 |
| `packages/stats/src/index.ts` | BI-128, BI-129, BI-130, BI-131, BI-132, BI-135 |
