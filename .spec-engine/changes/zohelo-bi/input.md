# Input: review of zohelo-bi

Reviewed 26 Dec 2026 at commit a71b949. Step 1 of `LIFECYCLE.md` for an existing product: this review takes the place
of the brief. It says what the product is for, what it holds, what it does today, what was wished for, decided,
rejected and found broken. It writes no requirement and proposes nothing. zohelo-bi is described on its own; what it
receives from zohelo-data is described as an outside source.

**What was read.** All files by script, and all 12 areas of the behaviour record ([brownfield](../../brownfield/)), which was
checked against the code on 26 Dec (#386). The titles of all 226 issues (200 closed) and 161 pull requests. The text of all
26 open issues, of the closed epics and design reviews, and of the issues and pull requests since the new portal (#359 to
#387); from these the lines that state a wish, a limit or a decision. All documents in `docs/`, and the five dated reports that
were deleted on 22 Dec, from the git history. The owner's vision and direction papers (14 Oct and 11 Nov 2026) are kept outside the
repository; they are named below as "vision" and "direction". The live portal was not opened.

## 1. The product in one paragraph

zohelo-bi is a portal at bi.zohelo.com in which a business reader finds, compares and understands public figures and takes
them to Excel or PowerPoint, without knowing an analytics tool. It has a home page that says what is going on, dashboards by
subject, an explorer, ready analyses, a catalogue of indicators, collections and a guide, in Polish and English. What looks clever comes
from written rules, not from AI. Since 12 Nov 2026 it shows only published real figures; the owner reviews new data there.

## 2. Who it is for and which problem it solves

| Who | What they need | Where it is said |
| :--- | :--- | :--- |
| Business readers without experience in analytics tools | an answer to a business question, guidance, the figure in Excel or on a slide | `docs/product-principles.md` |
| The owner | to review every new figure from Gold there, to change dashboards in readable files, to use the figures in his own research | O37, O40 (zohelo-data `docs/decisions.md`), direction |
| Analysts and journalists | what a number means, how each source measures it, a fixed address, a citation | #27, #30 |
| Readers with a phone, a keyboard or a screen reader | the same content, no value only by colour or hover | `docs/design-brief-user-layer.md` 2 |
| Programs and other sites, later | an open API and views to embed | #25, #45, #46 |

It is not for IT people or BI developers, and it is not another Power BI, Tableau, Looker, Superset, Metabase or Qlik (`docs/product-principles.md`).

The problem, in the owner's words from consulting: users ask for "export to Excel" because they want to work with the data in the tool they
know; they build their own presentations from single charts; and they want many charts on slides at once. BI tools are weak at all three.

## 3. What the repository holds

- .claude | description of one AI role (reviewer of screens) used by earlier sessions
- .github/SECURITY.md | how to report a security problem
- .github/backlog | the generated backlog: areas and 12 epics
- .github/dependabot.yml | weekly update proposals for packages
- .github/workflows | four workflows: check, deploy, screen reader runs, branch cleanup
- .gitignore | files kept out of the repository
- .prettierignore | files the formatter leaves alone
- .prettierrc.json | settings of the formatter
- .spec-engine/audit | scripts that counted files and issues for the behaviour record
- .spec-engine/backlog | verdict on every open issue, open questions, 11 draft tickets of 23 Dec
- .spec-engine/brownfield | what each area does today (BI-01 to BI-217), with evidence, and the mandatory elements the owner confirmed
- README.md | the portal on one page, rules of work, definition of done
- apps/portal/functions | the server part: one route file for /api
- apps/portal/index.html | the page the browser opens first
- apps/portal/package.json | packages of the portal
- apps/portal/public | fonts, icons, flags, headers, static mock-ups
- apps/portal/server | logic of the server part: requests, published files, errors, with tests
- apps/portal/src | the portal itself: pages, explorer, dashboards, home, analyses, topics, guide, data providers
- apps/portal/tsconfig.json | compiler settings
- apps/portal/vite-yaml.ts | turns the dashboard files into data at build time
- apps/portal/vite.config.ts | build settings; refuses sample data for production
- bun.lock | exact versions of all packages
- dashboards | 13 dashboards as YAML files and the official thresholds
- docs/ai-view-builder.md | the box that turns a question into a view: today by rules, a plan with AI
- docs/analysis-design.md | the ready analyses: rules, what is built, seven more ideas
- docs/architecture.md | parts and data flow
- docs/chart-catalogue-research.md | research on chart types, 19 sources
- docs/chart-catalogue.md | every chart type with when to use it
- docs/chart-library-proposal.md | structure of the chart library, approved 9 Nov 2026
- docs/chart-looks-spec.md | the looks of five chart types and their settings
- docs/dashboards.md | the form of a dashboard file
- docs/decisions.md | decisions that concern only this product
- docs/design-brief-user-layer.md | the owner's ideas for home, explorer and the list of dashboards
- docs/design-template.md | rules of the visual system
- docs/domain-labour.md | research and plan of the dashboard on work and income
- docs/national-dashboard-research.md | how the EU judges a country; base of "Polska w skrócie"
- docs/product-principles.md | business first: the owner's direction of 9 Nov 2026
- eslint.config.js | rules of the code check
- ops | checks, deploy and Cloudflare setup, generator of sample data
- package.json | commands of the repository
- packages/design-template | colours, type, styles, logos, a Power BI template
- packages/semantic | form of the published files and of dashboard files, checks, writer of Excel files
- packages/stats | statistics of the analyses
- packages/visuals | the chart library, 48 types
- tests/screen-reader | runs with NVDA and VoiceOver
- tests/ui | checks of every kind of page in a browser
- tsconfig.base.json | shared compiler settings
- vitest.config.ts | settings of the unit tests

## 4. What it does today

The behaviour record has 217 statements. In short:

| Area | Today | Record |
| :--- | :--- | :--- |
| Home, For you, hot topics | a box to ask or search; "Na czasie" (what people talk about, with the figures); own favourites and views; key figures; what is new in the data; three layouts to compare | BI-58 to BI-69 |
| Frame of the portal | ten kinds of pages, Polish and English, menu, search, old addresses still work, favourites kept in the browser only | BI-40 to BI-57 |
| Catalogue and indicator page | list with search and filters; per indicator facts, chart, other sources, method, licence, citation | BI-70 to BI-79 |
| Dashboards | 13 dashboards from YAML files, filters in the address, scorecards against official thresholds, unusual moves, list of all | BI-80 to BI-97 |
| Explorer | fields placed on a chart, 35 chart kinds, looks, rules that stop wrong charts, undo, address holds the view, rule-based question box | BI-98 to BI-117 |
| Collections | saved views, collections as board or slides, PowerPoint with charts that can be edited | BI-118 to BI-126 |
| Analyses | trend, season, forecast, two indicators together, regions growing closer; refusals with a reason | BI-127 to BI-135 |
| Charts | 48 types, table form of each, pointer and keyboard | BI-136 to BI-190 |
| Guide | 12 pages on the look, charts, numbers, accessibility, method | BI-191 to BI-204 |
| Data | published files of zohelo-data (contract v2) through its own API; "brak danych" where nothing is published; draft mark | BI-02, BI-03, BI-17 to BI-39 |
| Access and delivery | sign-in on every address, checks before a merge, deploy of main, release notes, no write keys | BI-01, BI-05 to BI-16, BI-205 to BI-217 |

Counted on 23 Dec 2026 (`.spec-engine/backlog/questions.md`): at most 153 of 458 dashboard cards can have data; the pages on transport and on the
state have none. Five dashboards were written by hand after research (Polska w skrócie, economy, business, finance, labour); eight are generated starters.

## 5. Goals, ideas and wishes found

**The four needs that BI tools miss** (`docs/product-principles.md`): figures into Excel by copy and paste; charts as objects that can be
edited in PowerPoint; many charts at once on slides, with a free layout, titles and notes; the reader's own views put together into a board or a story.

**The owner's six ideas for the first layer** (`docs/design-brief-user-layer.md` 2): help and guidance in plain language; free exploration; easy for
everyone; favourites, featured, recommended, popular and saved views; a background on the home page; roles and later free and paid plans.

**Wished for and not built, or built in part:**

- Real data on every dashboard; hand-made dashboards for the eight remaining subjects, each after research (`docs/domain-labour.md` shows the method; next in line was population).
- Own dashboards put together from saved views (handover of 4 Nov, deleted, in git).
- Favourites, views and collections that survive another device: accounts (audit of 10 Nov, finding 9; `docs/architecture.md`; #47).
- A watch list and a message when a figure changes (#47).
- A public read-only tier with API, limits and embedded views (#25, #45, #49). The old /embed page was removed because sign-in blocked it (#360).
- The question box with an AI model behind it; the rule-based one stays as the fallback (`docs/ai-view-builder.md`).
- Seven more analyses: in constant prices, what a change is made of, what influences X, did something change after a date, which regions are alike, how unequal, two scenarios (`docs/analysis-design.md`).
- A forecast shown in the explorer; an analysis pinned to a collection; a card that states the sentence of an analysis (`docs/analysis-design.md`).
- Results that say which date the data are from, because figures are revised (`docs/analysis-design.md`).
- Hot topics that also order "For you" and the key figures (#362).
- Counties and communes on maps and in the explorer (#31, `docs/design-brief-user-layer.md` 4.2).
- Large selections beyond the limit of the query service (#48).
- A space with example dashboards on made-up company data, apart from the public figures (#28, #55 to #57). The look for Power BI was made for it (#369).
- Drill by a click on the chart, the 48 breakdown tables in groups, the chart before the controls (review of 9 Nov, audit finding 4).
- Reading a whole dashboard into PowerPoint and Excel, checked in real Office on Windows, not only in LibreOffice (audit finding 12).
- A test with five real users: find a number, compare two regions, make a slide (audit, recommendation 7).

**The direction of 11 Nov 2026** for this product: "find, compare, analyse, take to Excel and PowerPoint"; simple in front, powerful behind; real numbers before new
features; a subject is finished (sources, thresholds, dashboard) before the next begins.

## 6. Rules and limits already decided

| Decision | Where |
| :--- | :--- |
| Business readers first; not another BI tool; rules in front, AI only on top | owner, 9 Nov 2026, `docs/product-principles.md` |
| The new design (template) is zohelo-bi; the old portal is gone | owner, O27, O28 |
| The portal shows Gold data only and no sample data; what is missing says "brak danych"; a draft is marked | owner, O37, O40 |
| Production is also the place of review; no decision step for publishing | owner, O37 |
| Every indicator from every source that publishes it; sources are compared, never swapped | owner, O31 |
| Hot topics are ranked by rules; headlines only as links | owner, O32 |
| Sign-in for everybody at first; open for reading only after a security review | owner, O6 and #25 |
| The portal has no write key; it reads the published files and one table through the query service | architect, #34 (D7) |
| Quoting is the defence against harmful filter values | architect, D20 |
| Charts, views and filters are addresses that can be shared | #30, `docs/architecture.md` |
| No second axis on a chart; the chart types that were judged and left out | guide of the portal (`apps/portal/src/tpl/guide/chartKinds.ts`), `docs/chart-catalogue.md` |
| No free model builder, no parameter panels, no machine learning, no "insights" without a question | `docs/analysis-design.md` |
| WCAG 2.2 AA; every drag also by click and keyboard; text on charts at least 11 px; widths 1440, 768 and 390 | `README.md`, `docs/design-brief-user-layer.md` |
| Colours only from the shared list; green and red only where the direction is agreed, and said in words too | `docs/design-template.md` |
| Numbers, months and texts in the reader's language; changes of rates in percentage points; periods in words | #320, #324, #332 |
| Mandatory elements Z1 to Z7: every kind of page checked, every module with a test, no dated reports, links resolve, sign-in on every address, no sample data in production, checks before every merge | owner, 22 Dec 2026 |
| All rights reserved | owner, #33 |
| Each repository documents itself | owner, O42 |
| Work on this product is limited to showing Gold data, since 12 Nov 2026 | owner, O40; opened again by the owner on 26 Dec 2026, who wants the full specification and backlog of all three products |

## 7. Tried, replaced or rejected

- The first portal (explorer with a matrix, dashboards in two older forms, charts by Vega) was built 28 Oct to 3 Nov and removed on 10 Nov (#360). Views to embed went with it (/embed).
- A shared design package for all products (#32, #66, #67, #214, #215) was given up when the new design became zohelo-bi.
- Sample data in production, 10 to 12 Nov, was ended by the owner (#364). Sample data stay for local work and the page checks.
- The live metric routes and the hand-written list of measures were removed (#374).
- Summary cards on the list of dashboards lost to the board (owner, 9 Nov).
- A financial-markets style (candlestick) was not proposed, because no source has such data (`docs/chart-library-proposal.md`).
- Eight unrelated figures on the home page and the catalogue statistics were to go in the layout "Przegląd i drzwi"; the owner has not chosen a layout yet.
- PMI was taken out because of its licence; figures of NBP wait for its terms (O37).

## 8. What broke, and what keeps breaking

| What | Evidence |
| :--- | :--- |
| More was built than there was data for: 288 made-up indicators against 7 real ones on 10 Nov; two thirds of the cards still have no data | audit of 10 Nov; `.spec-engine/backlog/questions.md` Q1 |
| Missing data shown as an error or as endless loading; one missing figure took a whole row with it | #364 |
| Charts that were wrong by statistics: sums of averages, regions joined by a line | review of 9 Nov, finding 1; rules since then, BI-103 |
| Areas, sources or units mixed in silence | #322; `.spec-engine/backlog/tickets/zohelo-bi-mixed-units.md` |
| English numbers, months and names on Polish pages; dates instead of periods | #320, #321, #332, #335 |
| Tables cut off on a phone, chart far below the controls | #276, #323, review of 9 Nov |
| Series told apart only by colour, no table behind a chart, contrast, names for screen readers | #331, #333, #336, #349 to #356 |
| Copies of the published form fall behind the original | #345, BI-29 |
| The draft mark is lost in exports | `.spec-engine/backlog/tickets/zohelo-bi-draft-mark-exports.md` |
| main can be changed without the checks | #94 |
| A featured view opens something else than its name says | `.spec-engine/backlog/tickets/zohelo-bi-featured-link.md` |
| The first page was one file of 2 MB; divided by page since #360 | audit finding 8 |

## 9. Open issues

All 26, with what each one still holds. The verdict of 23 Dec is in `.spec-engine/backlog/issue-audit.tsv`.

- #20 | container of the area catalogue and indicator pages
- #21 | container of the area explorer
- #22 | container of the area dashboards
- #23 | container of the area API and embedded views
- #24 | container of the area platform
- #25 | public reading, API and embedded views; saved views and two languages exist, the rest waits for the owner
- #28 | space with example dashboards on made-up company data; nothing built
- #33 | safer repository; only the protection of main is open
- #34 | reading the published files; done
- #36 | security review before opening to the public; not done
- #39 | reading the generated list of measures; done or out of date
- #40 | Eurostat in the portal; generic, only the check per source is missing
- #41 | World Bank in the portal; same as #40
- #42 | NBP in the portal; same as #40, waits for the terms of NBP
- #43 | GUS BDL in the portal; same as #40
- #44 | GUS DBW in the portal; same as #40
- #45 | public API; not built
- #49 | open the reading addresses to everybody; waits for the security review
- #55 | made-up data kept apart from public data; not built
- #56 | place in the menu for the example dashboards; not built
- #57 | six example dashboards; not built
- #70 | checks before a merge; only the protection of main is missing
- #79 | independent security review; not done
- #80 | repairs after the security review; wait for it
- #94 | protection of main; a setting only the owner can change
- #345 | copies of the published form are behind zohelo-data; the text of the issue is out of date

Three pull requests with package updates are open (#373, #375, #376).

## 10. Questions the input leaves open

- What readers see where nothing is published yet: the empty card, or nothing.
- Whether the space with made-up company data still belongs to this product.
- Whether the portal is to be opened to the public, and whether an API comes with it.
- Which home page layout and background the owner chooses; three of each wait since November.
- Whether readers get accounts, or favourites stay in the browser.
- Whether free and paid plans and roles are still wanted.
- Whether the question box ever gets an AI model behind it.

## 11. Limits of this review

- Closed issues and pull requests before #359 were read by title, except the epics and the design reviews. They describe the portal that was removed.
- Statements on today's behaviour come from the behaviour record. A script proves that every file is named there; not every statement was compared with the code again.
- How many indicators are published today was not measured; the last count is of 23 Dec.
- The live portal was not opened, because it asks for sign-in.
