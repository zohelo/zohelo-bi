# Checks before merge

## BI-05 Every change is checked before merge `observed`
- Given a pull request
- When it is checked
- Then lint, format, types, unit tests, dashboard check, build, API smoke test, accessibility and UI checks run

Evidence: .github/workflows/check.yml.

## BI-205 Workflow actions are pinned `observed`
- Given a workflow file
- When the check runs
- Then it fails on an action not pinned to a 40-character SHA with a version comment

Evidence: ops/check-pins.sh.

## BI-206 Linked task and backlog files are validated `observed`
- Given a pull request
- When the check runs
- Then the pull request must link a task and the backlog files must be valid, using the sync script of zohelo-data at a pinned commit

Evidence: .github/workflows/check.yml.

## BI-207 Static checks `observed`
- Given the code
- When the check runs
- Then strict TypeScript for every package and the Functions, eslint with hook rules, prettier and vitest must pass

Evidence: package.json, eslint.config.js, vitest.config.ts, tsconfig.base.json.

## BI-208 The checked build is the production build `observed`
- Given a pull request
- When it builds
- Then the live production build is made and checked for sample data

Evidence: check.yml.

## BI-209 Secret steps are skipped for forks and bots `observed`
- Given a pull request from a fork or Dependabot
- When the check runs
- Then smoke, live screenshots and live accessibility are skipped; the rest run

Evidence: check.yml.

## BI-210 API smoke test `observed`
- Given a built portal served with the catalog read token
- When the smoke test runs
- Then a portal route answers and the measure catalogue returns rows

Evidence: ops/smoke.sh, ops/pages-dev.sh.

## BI-211 Smoke covers published files per source `inferred`
- Given a published catalogue
- When the smoke test runs
- Then it reads catalog, latest and one series for each source with published KPIs. Not met today: only the Gold measure catalogue is checked

Evidence: issues #40-#44, ops/smoke.sh.

## BI-212 Live screenshots `observed`
- Given the production build on real data
- When the check runs
- Then home and one indicator page (a draft first) are captured with a summary of counts and failures; sample text or a page error fails

Evidence: ops/live-screens.sh, live-screens.mjs.

## BI-213 Accessibility on live data `observed`
- Given the listed routes in both languages at 1440 and 390 px
- When axe runs
- Then a new serious or critical violation, a page that did not load or a baseline entry without a bug fails; moderate ones are reported

Evidence: ops/a11y.sh, a11y.mjs, a11y.config.mjs, a11y-baseline.json.

## BI-214 UI checks on sample data `observed`
- Given every page in tests/ui/pages.json
- When the UI suite runs
- Then axe has no violation at 1440, 768 and 390, every tab stop has a visible ring and is on screen, no sideways scroll at 1280 to 390, chart text at least 11 px; screenshots are uploaded

Evidence: tests/ui/run.mjs, pages.json.

## BI-215 Every page kind is in the UI check `observed`
- Given a new page kind
- When it is added
- Then it gets an entry in tests/ui/pages.json (mandatory Z1)

Evidence: .spec-engine/brownfield/mandatory-elements.md, tests/ui/pages.json.

## BI-216 Screen reader runs `observed`
- Given a change to portal or chart sources
- When the screen reader workflow runs
- Then NVDA and VoiceOver flows check skip link, headings, menu states, chart description and spoken values; transcripts are uploaded; it is not a required check

Evidence: .github/workflows/screen-reader.yml, tests/screen-reader.

## BI-217 Main is protected `inferred`
- Given the main branch
- When someone pushes or merges
- Then a pull request with a green check is required and force pushes are blocked. Not met today: no rule applies to main (read 23 Dec 2026)

Evidence: issue #94, repository rules for main.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `.github/workflows/check.yml` | BI-05, BI-206, BI-208, BI-209, BI-217 |
| `.github/workflows/screen-reader.yml, tests/screen-reader/*` | BI-216 |
| `ops/check-pins.sh` | BI-205 |
| `ops/check-live-build.sh` | BI-208, BI-17 |
| `ops/{smoke,pages-dev}.sh` | BI-210, BI-211 |
| `ops/live-screens.{sh,mjs}` | BI-212 |
| `ops/{a11y.sh,a11y.mjs,a11y.config.mjs,a11y-baseline.json}` | BI-213 |
| `tests/ui/*` | BI-214, BI-215 |
| `**/*.test.ts, **/*.test.tsx` | BI-207 |
| `packages/{semantic,stats,visuals}/tsconfig.json, apps/portal/tsconfig.json, apps/portal/functions/tsconfig.json` | BI-207 |
