# Notes of the independent reading

First reading on 27 December 2026 by an AI session that did not write the issues; it read all 246 issues beside the program files. Each note has the answer of the architect. The quoted words are those of the issue at the time of the reading. A second reading by the same session looked at the 79 changed and new issues. The corrections made after its 17 notes were checked by script only. Five issues were added because of the notes: DATA-020, FRAME-014, FRAME-015, GUIDE-012, PERSON-008. CHECK-025 was changed once more on 27 December 2026, after the readings; only the script has checked that text.

## First reading

- FRAME-001 | "and every actions.ts (export const actions" | R-06: PERSON-001, GUIDE-009 and OPEN-006 create actions.tsx (they draw JSX). A glob for actions.ts never finds them: no star, no hint, no embed code in a normal run. apps/portal/src/tpl/explore/actions.tsx already exists and exports only CopyButton, no `actions`.
  Answer: actions.ts and actions.tsx are both collected; a file without the asked name is skipped.
- FRAME-001 | "every search.ts of a part (export function find(words, list, lang)) except the one in shell" | R-06: apps/portal/src/tpl/explore/search.ts exists today and exports searchDocs, searchKpis, suggestKpis and others, but no find. The glob collects it and the registry gets undefined.
  Answer: Same rule: a search.ts without find is skipped. Scenario 4 proves it with the two files of today.
- DATA-017 | "apps/portal/server/published.ts passes the size of the stored file in the header X-Figures-Bytes" | R-06: published.ts gives back text only and route() in apps/portal/server/query.ts gives back only the body; the Response and its headers are built in apps/portal/functions/api/[[route]].ts. Neither file is in the change list, so the header can never leave the server and the 5 MB stop never works.
  Answer: query.ts and [[route]].ts are in the change list; published.ts offers the size in a function of its own.
- ACCESS-003 | "PORTAL_CHECK_CLIENT_ID empty" | R-06: The step "Cloudflare setup" of .github/workflows/deploy.yml runs bun ops/ensure-platform.ts with an env that has no PORTAL_CHECK_CLIENT_ID, and no issue adds it there (CHECK-012 names it only for open-pages.mjs). So the value is always empty in a real deploy, the rule is never made, and CHECK-012, CHECK-013 and CHECK-014 are refused at the sign-in.
  Answer: CHECK-012 gives the name to the step "Cloudflare setup", so the rule is made with the first deploy after it.
- DATA-014 | "After DASH-003 and DASH-004 nobody asks for them there." | R-06: apps/portal/src/tpl/dashboard/yardsticks.ts:4 imports validateYardsticks, YardstickFramework and Yardsticks from "@zohelo/semantic" and is in the change list of neither DASH-003 nor DASH-004. After DATA-014 the types and the build break.
  Answer: yardsticks.ts is changed by DASH-004. DATA-014 is in the next release, because core never waits for a module.
- PERSON-002 | "The role of the reader goes from apps/portal/src/tpl/personal.ts" | R-06: apps/portal/src/tpl/usePersonal.ts:5 imports loadRole and Role from ./personal. The issue only reads that file; PERSON-004 takes the role out of it in release 2. Between the two, type check and build break.
  Answer: The role goes with PERSON-004, which now changes personal.ts too.
- PERSON-006 | "It is written when the page of the indicator or the home page has shown the value for 5 seconds." | R-06: Only personal.ts and changed.ts are changed. No page calls the new function, neither here nor in PERSON-007 (ForYou.tsx only reads). "seen" is never written, so PERSON-007 always says "Nothing new".
  Answer: The star that stands on every tile writes it after 5 seconds; TRUST-009 hands it value, period and day.
- TRUST-005 | "for a value whose published series states a change" | R-06: apps/portal/src/data/live.ts (selectSeries) copies named fields only, so `revisions` never reaches a page, even when zohelo-data publishes it. The issue only reads types.ts and no DATA issue carries the field.
  Answer: New issue DATA-020 brings the statement of a change to the pages. TRUST-005 waits for it.
- TRUST-008 | "when the published list says it was withdrawn" | R-06: The form v2 has no field for it (packages/semantic/schemas/v2/catalog.schema.json: only status), and mapCatalog in apps/portal/src/data/live.ts drops unknown fields. No issue carries it, so CATAL-006 and COLL-003 can never show "withdrawn on" and their examples cannot pass.
  Answer: The same DATA-020 brings the list of withdrawn indicators, named as a proposal to zohelo-data.
- CHECK-001 | "answers /api by calling route() of apps/portal/server/query.ts" | R-06: Later proofs need more than route(): POST /api/fault (FRAME-004, functions/api/fault.ts), functions/_middleware.ts (ACCESS-004), the size header made in functions/api/[[route]].ts (DATA-017), functions/open/... (OPEN-002 to OPEN-004). Those issues belong to other modules and do not have serve.ts in their lists.
  Answer: serve.ts runs the programs of apps/portal/functions by their path, with _middleware.ts first. Scenario 4 proves it.
- ACCESS-011 | "adds one exception to the sign-in for /open/* and /embed/*" | R-06: Three things keep the addresses closed: functions/_middleware.ts of ACCESS-004 answers 403 to every function address without the sign-in header, so also to /open; the page /embed needs its program from /assets/*, which stays behind the sign-in; and /open (OPEN-004) and /embed?... (OPEN-005) are addresses without a further part.
  Answer: The five exceptions are named one by one, _middleware.ts and _routes.json are changed, and a scenario searches /assets for figures.
- OPEN-005 | "registers /embed?<view>" | R-06: apps/portal/src/tpl/legacy.ts rewrites /embed to /kpi/<metric> or / before the first render (apps/portal/src/main.tsx applies it), so the registered page is never reached. legacy.ts is not named.
  Answer: New issue FRAME-014 frees /embed and keeps the old form with metric=. OPEN-005 waits for it.
- ACCESS-012 | "allows framing by other sites for /embed and keeps the refusal for all other addresses" | R-06: apps/portal/public/_headers:5-6 sets frame-ancestors 'none' and X-Frame-Options DENY for /*. Cloudflare Pages adds the headers of all rules that fit, so a second rule for /embed leaves the refusal in force.
  Answer: The rule for /embed first takes the two headers away and then sets the full one.
- CHECK-020 | "All three go, with every line that names them." | R-06: README.md:41 and .prettierignore:11 name them. README.md is only read and .prettierignore is not listed, so the example "no file" cannot be reached.
  Answer: README.md and .prettierignore are in the change list; the remark in ops/a11y.config.mjs goes with LOOK-002.
- CHECK-022 | "tests/ui/pages.json opens /?wariant=homeLayout:brief under the name tpl-home-brief." | R-06: Two more entries use the switch: tpl-home-A (line 44, homeBg:A) and tpl-home-C-story (line 49, ready .h-story .zc-plot). The second fails as soon as HOME-005 or HOME-006 removes the story layout; the example "0 hits" needs all three gone.
  Answer: All three entries are named, and HOME-005 waits for this issue.
- EXPLOR-022 | "draw them by the action "hint" (GUIDE-009)" | R-06: This issue and ANALYS-005 stand before GUIDE-009 in the order and do not wait for it. The action does not exist yet, nothing is drawn and the proof cannot pass.
  Answer: EXPLOR-022 and ANALYS-005 wait for GUIDE-009.
- FRAME-007 | "This page does not exist or has moved." | R-06: ops/a11y.config.mjs:10 recognises a lost page by the old titles ("Nie ma takiej strony", "Page not found"). After the change a lost page passes the check of accessibility as a good one.
  Answer: Both titles are given. LOOK-002 waits for this issue and sets them in ops/a11y.config.mjs.
- CHECK-023 | "an issue that changes a screen brings its new picture" | R-06: No other issue says so, and its coder sees only its own text. The issues after it that change one of the twelve screens (HOME-005, HOME-008, EXPLOR-018, DASH-017 and others) turn the check red without a reason they know.
  Answer: A failing check ends with the command to approve a new picture, and the issue moved to release 3, after the large changes of screens.
- TRUST-010 | "Until they are done the proof names these four as known and fails for every other one." | R-06: No later issue takes a name out: tests/proof/trust/draft-everywhere.mjs is in no change list of DASH-006, EXPLOR-006, COLL-003 or OFFICE-002. The four stay excused for ever. The slide and the picture are repaired by OFFICE-003, which is missing from the four, so the proof is red from the start.
  Answer: A way is excused only as long as the proof file of the repairing issue does not exist. The slide (OFFICE-003) is the fifth.
- HOME-008 | "the choice is kept in the browser under zohelo-bi.hot-first.v1" | R-06: The name must stand in ops/access/kept-in-browser.yaml (ACCESS-009: every name, "none besides"; ACC-05), from which GUIDE-002 shows the list. That file belongs to another module and is not named; the proof of ACCESS-009 goes red.
  Answer: ACCESS-009 lists this name from the start.
- OPEN-001 | "Texts it finds outside the account panel are named with file and page." | R-06: apps/portal/src/tpl/guide/BuildingPage.tsx:182-183 promises "dostęp bez logowania zostaje" and "free access without signing in stays". The example demands 0 hits, but the only new file is the proof and no issue repairs that page.
  Answer: New issue GUIDE-012 corrects the page on building. OPEN-001 waits for it.
- DATA-010 | "New: the list of indicators gets latest:" | R-06: apps/portal/src/data/dummy.ts:193 also gives back a Catalog and is not in the change list. With a required field the type check breaks; with a missing one the sample mode says nothing.
  Answer: dummy.ts is in the change list and says "ok".
- CHECK-013 | "opens one alert at once through ops/watch/alert.ts" | R-06: deploy.yml has only permissions: contents: write. The alert is an issue on GitHub and is refused without the right to write issues.
  Answer: deploy.yml gets the right "issues: write" for this job.
- CHECK-002 | "The list holds every indicator of the dashboards poland, economy and labour." | R-05: The three files dashboards/domains/poland.yaml, economy.yaml and labour.yaml name 78 different indicators (31, 33, 29), not at most 40. Both sentences cannot be met.
  Answer: The list has 78 indicators. Measured with the sample provider: about 640 KB without breakdowns, so breakdowns get a shorter history and 1 MB stays.
- DASH-005 | "/d/labour with stored files -> 3 cards, "6 charts wait for data"" | R-05: dashboards/domains/labour.yaml has 5 cards on the overview (45 on all pages). With the stored fixtures the overview can show only two of the five, the map of unemployment and the table; no 9 cards stand anywhere on it. With avg_wage added no card more appears there, because avg_wage is only a row of the table. OFFICE-006 and OFFICE-007 assume the same 9 cards.
  Answer: The example has the true numbers: 5 cards, 2 shown, 3 wait. OFFICE-006 and OFFICE-007 count 5 cards on the wide set.
- DASH-010 | "transport -> "transport 0 of 41 cards"" | R-05: transport.yaml has 23 cards (3 on the overview), and labour has 5 cards and 5 tiles on the overview or 45 cards in all, not 9. The text also does not say whether the overview or all pages count.
  Answer: All pages count; transport has 23 cards; the other example is a dashboard of the test.
- DASH-011 | "13 dashboards, 7 with figures -> 7 entries" | R-05: With the six stored fixtures only 5 of the 13 dashboards name a published indicator: economy, finance, labour, poland, population. DASH-012 uses the same 7 and "6 dashboards wait for data".
  Answer: 5 of 13 dashboards have figures here; DASH-012 says 5 rows and 8 waiting.
- ANALYS-004 | "/analizy?a=trend&k=avg_wage" | R-05: apps/portal/src/tpl/pages/Analysis.tsx:37-44 reads r= (question), i= (indicator), geo= and s=. a= and k= are ignored, so the page opens with its default and the proof fails; a coder may add a second form of address.
  Answer: The address is /analizy?r=trend&i=avg_wage.
- ANALYS-005 | "link /przewodnik/metody" | R-05: The guide has no page "metody"; its slug is metodologia (apps/portal/src/tpl/guide/sections.ts). The link leads to an unknown page.
  Answer: The link is /przewodnik/metodologia.
- HOME-005 | "given unemployment, a figure without a limit" | R-05: dashboards/yardsticks.yaml holds a limit for unemployment_lfs (framework MIP: average of 3 years, at most 10). By the rule of this issue its tile is coloured by the limit, against the example.
  Answer: The example uses avg_wage, which has no limit.
- DASH-002 | "import { parseDashboardV3 } from "@zohelo/semantic/dashboards"" | R-05: There is no parseDashboardV3. The function is validateDashboardV3 (packages/semantic/src/dashboardsV3.ts:357).
  Answer: The name is validateDashboardV3.
- DASH-004 | "import of parseDashboardV3 or measureValue from "@zohelo/semantic" -> 0 lines" | R-05: parseDashboardV3 does not exist, so the search finds nothing and hides apps/portal/src/tpl/dashboard/yardsticks.ts:4, which still reads the old entry.
  Answer: The search covers every name that the new entry hands out.
- EXPLOR-009 | "DATA-008 gives back what is missing." | R-05: It is DATA-007 that gives the missing series; DATA-008 is the store of the last good content. The coder reads the wrong file.
  Answer: It is DATA-007 and its file missing.ts.
- DATA-016 | "each at most 60 characters of a-z, 0-9, / and -" | R-04: The own example has version "0.9" with a dot, and /kpi/hicp_annual_rate has an underscore. By the rule both are refused, so most faults are never counted.
  Answer: Underscore and dot are allowed.
- CHECK-014 | "740 of 744 -> "99.5 percent, limit 99.5: met"" | R-04: 740 of 744 is 99.462 percent, below 99.5. Rounding before the comparison calls a missed limit met.
  Answer: The share is compared unrounded; 740 of 744 is not met, 741 is met.
- DATA-012 | "the first indicator that names the source first" | R-04: In packages/semantic/fixtures/v2/catalog.json world_bank_wdi and gus_dbw stand first in no indicator; only eurostat, gus_bdl and nbp do. Three sources are read, not five.
  Answer: A source that stands first nowhere is read from an indicator that names it at all.
- FRAME-004 | "files.change("v2/calendar.json", releases without date)" | R-04: route() checks each file against its schema and calendar.schema.json requires date. The page gets a failed answer, not a break while drawing; the fence is never reached.
  Answer: A page only for proofs throws while drawing; FRAME-001 collects such pages in a build for proofs.
- LOOK-001 | "files.change of one series file: values "x"" | R-04: series.schema.json allows only number or null, so the server refuses the file. The card then says "The figures of this chart could not be read", not "could not be drawn".
  Answer: The same way: a page with three cards of which one throws.
- TRUST-001 | "CZ in mln_ncu -> answer" | R-04: The unit mln_ncu is published as "million, source currency" (fixtures/v2/catalog.json). Nothing published says koruna, so the sentence "(million koruna)" can only come from a word made up in the program.
  Answer: The sentence takes the published name of the unit; EXPLOR-004 and CATAL-005 too.
- OPEN-001 | "server of the proofs -> 404" | R-04: The same issue says /open answers "like any unknown address". The portal has no 404 for those: it gives index.html with status 200 and draws the page NotFound.
  Answer: The example says what really comes: the page of the portal without a figure.
- CATAL-008 | "method_pl empty -> "tylko po angielsku"" | R-04: The form v2 has no method text: catalog.schema.json knows definition_pl and definition_en, both required, and names in both languages, all required. Methodology in apps/portal/src/tpl/pages/Indicator.tsx draws no method text either. The case cannot come from a published file.
  Answer: The issue now marks the names of licences, which the list gives in English only.
- CATAL-009 | "from the published descriptions: what is counted, who is asked, how often" | R-04: The form v2 has no description for each source: catalog.schema.json gives sources[] only source_key, names, licence_key and register_id, and one definition for each indicator. The first example can only be met with a text invented in whyDifferent.ts; otherwise the page always says "The publishers do not say why".
  Answer: The reasons stand in a file with the address of the publisher's page that says so; without an entry nothing is claimed.
- CHECK-010 | "git grep -l CATALOG_READ_TOKEN -- ":!.spec-engine" -> no file" | R-03: ACCESS-001, which comes before, demands the name in ops/ensure-platform.ts (value null). ops/a11y.sh:11 and ops/live-screens.sh:12 hold it until CHECK-020, and .github/backlog/epics/platform-published-loader.yaml:142 names it too. The example cannot be true.
  Answer: The example names the three files that keep the name and why; .github/backlog is left out of the search.
- ASK-001 | "buildView in apps/portal/src/tpl/ai/intent.ts" | R-03: intent.ts has 926 lines and is divided only by ASK-002 in release 2. CHECK-006 (before it) refuses every pull request that changes a file of more than 500 lines.
  Answer: ASK-002 is in release 1 and comes first.
- COLL-002 | "apps/portal/src/tpl/pages/Collection.tsx and the button "keep"" | R-03: Collection.tsx has 543 lines and is divided only by COLL-005 in release 2; CHECK-006 refuses this change and that of COLL-003.
  Answer: COLL-005 is in release 1 and comes first.
- COLL-002 | "the button "keep" of apps/portal/src/tpl/pages/Explore.tsx show what COLL-001 gives back" | R-03: Explore.tsx is not in the change list and belongs to the module Explorer (A-02), so the coder cannot do this half. EXPLOR-011 does it, two issues doing one thing.
  Answer: The button in the explorer belongs to EXPLOR-011; this issue makes the sentences.
- DATA-005 | "bun packages/semantic/schemas/compare.ts --write copies them and sets the commit in SOURCE.md" | R-03: By DATA-004 --write copies all files, examples too, and sets both SOURCE.md. The run here also changes packages/semantic/fixtures/v2, which belongs to DATA-006 and is not in the list; the tests on today's examples then no longer hold.
  Answer: --write takes schemas or fixtures.
- DATA-001 | "and the type CatalogRow go" | R-03: CatalogRow stands in packages/semantic/src/index.ts, which this issue only reads; DATA-003 removes it.
  Answer: The type goes with DATA-003, and the text says so.
- OPEN-002 | "answers /open/v1/indicators (list)" | R-03: The proof tests/proof/open/closed.mjs of OPEN-001 demands that /open/v1/indicators gives no figure. Only OPEN-003 changes that proof, so the check of OPEN-002 is red.
  Answer: OPEN-002 changes the proof.
- COLL-007 | "collections, saved views and favourites" | R-03: design.json does not allow "Collections and saved views" to import from "Personal layer" (which itself imports Collections, so it would be a circle). apps/portal/src/tpl/personal.ts holds the favourites; CHECK-030 refuses the import.
  Answer: The personal layer registers what it keeps (new issue PERSON-008); the file asks the registry.
- HOME-004 | "the rules of the list of dashboards stay until DASH-013 has its own" | R-03: The next sentence says that the old file keeps only @import lines. Both cannot hold for lines 519-769 of home.css. The rules of the layout "brief" (770-893) are given to no new file, and HOME-006 cleans only hero.css, so they stay for ever.
  Answer: board.css takes lines 519 to 893 and is removed by HOME-006 after DASH-013.
- EXPLOR-014 | "The old file keeps only @import lines in the order of today, so that every rule wins as before." | R-03: The subjects are not in one piece in the file: filters 37-113, catalogue and indicator 114-357, bar, popovers and forms 358-942. bar.css before or after pages.css changes the order of rules, against the second example. bar.css would also have about 660 lines, over the limit of 500.
  Answer: Cut by line ranges into consecutive pieces.
- EXPLOR-013 | "The old file keeps only @import lines in the order of today, so that every rule wins as before." | R-03: The subjects lie mixed: picker 607-680 and again 999-1141 (picker v2), wells 401 and again 1142 (folded wells), looks 1214, with catalogue, matrix and v4 sections (681-998) given to no file. Files by subject cannot keep the same rules in the same order.
  Answer: Cut by line ranges into consecutive pieces.
- FRAME-008 | "The old file keeps only @import lines in the order of today, so that every rule wins as before." | R-03: The subjects lie mixed in shell.css: narrow widths at 727 and 862, home blocks at 873, 1155 and 1412, chart tools at 1111, sidebar again at 1652. phone.css imported last would win over rules that today come after it. The second example cannot hold.
  Answer: Cut by line ranges into consecutive pieces; the last one is last.css, and FRAME-009 uses it.
- LOOK-006 | "The old file keeps only @import lines in the order of today, so that every rule wins as before." | R-03: In zt.css the order is buttons 41, tags 221, cards 281, navigation 388, table 497, menu 527, tooltip 561, states 578. controls.css (buttons, tags, menus) and cards.css (cards, tables, states) lie mixed, so two files cannot keep the order of rules.
  Answer: Cut once at line 388.
- GUIDE-003 | "The old file keeps only @import lines in the order of today, so that every rule wins as before." | R-03: In guide.css the order is brand 493, colours 699, layout 870, sidebar 1064, dashboard 1238, chart library 1327, components 1448, phone 1643. samples.css (brand, colours, components) has layout and library in its middle, so the order of rules changes.
  Answer: Cut by line ranges into consecutive pieces.
- OFFICE-003 | "apps/portal/src/tpl/ui/pptx.ts and apps/portal/src/tpl/explore/exportView.ts take the source line from facts.ts" | R-02: Only the slide is covered. The title says "Pictures and slides", but the source line of a picture is made in apps/portal/src/tpl/ui/copy.ts from the text its caller hands over, and neither copy.ts nor a caller is in the change list. pptx.ts is said to change but is only read.
  Answer: The issue is about slides; pictures are done by EXPLOR-006 and DASH-006. pptx.ts is only read.
- HOME-005 | "five key figures" | R-01: The five and the order of those that take a free place are not named. Today's list in apps/portal/src/tpl/pages/Home.tsx (DEFAULT_FIGURES) has eight and no budget balance, which the second example shows. With the stored fixtures only four of today's eight are published, so "5 tiles" cannot be reached.
  Answer: The ordered list of seven keys stands in the issue, and the proof uses the wide set.
- OPEN-003 | "The limit is set as a rule of Cloudflare by apps/portal/server/open/limit.ts through a counter in the answer cache" | R-01: A rule of Cloudflare and a counter in the program are two different things, and a count for each address needs something kept about it, against "without keeping the address of the caller".
  Answer: One way: a count under a hash of address and minute for 60 seconds. The description says that each data centre counts alone.
- DATA-009 | "An answer that leads to the sign-in is told apart" | R-01: fetch follows the 302 to another site and then fails like a lost connection (no permission across sites), so the program sees no difference unless a certain way is chosen.
  Answer: fetch asks with redirect: "manual"; opaqueredirect means signed out.
- ACCESS-004 | "runs before every address of the server part" | R-01: apps/portal/functions/_middleware.ts makes Cloudflare Pages run a function for every address, pages and /assets/* too (each counts against the daily number of the free plan). Another coder would put it at functions/api/_middleware.ts, which leaves /open without it.
  Answer: functions/_middleware.ts with _routes.json, which names only /api/* until release 5.

## Second reading, of the changed and new issues

- CHECK-001 | "Stored published files take the place of the store in env, so no key and no network is used." | R-06: There is no store in env to replace: apps/portal/server/published.ts:19-34 fetches STORAGE_ENDPOINT_URL with a signed request (decision D7: no R2 binding) and throws when the address or a key is missing. A coder who puts an object into env gets HTTP 500 on every file.
  Answer: serve.ts answers at a second address in the place of the store, and the programs get that address with two made-up keys.
- CHECK-001 | "runs the programs of apps/portal/functions by their path as Cloudflare does" | R-06: apps/portal/functions/api/[[route]].ts begins with caches.default.match. serve.ts is started with bun, and bun has no `caches` (tested: typeof caches is "undefined"), so every /api address breaks. With a true cache the opposite fault comes: an answer is kept for 3600 seconds (line 74), and files.change or files.remove shows nothing, so scenario 3 (404, then 200) fails. OPEN-003 needs a cache that works.
  Answer: serve.ts gives a cache in memory that honours max-age and is emptied after every change of a stored file. Scenario 6 proves it.
- CHECK-001 | "serves the built portal with the lines of apps/portal/public/_headers" | R-06: It does not say how rules join. ACCESS-012 needs "! Name" to take a header away and all fitting rules to be added; without that in serve.ts its proof framing.mjs cannot pass, and serve.ts is not in the change list of ACCESS-012 (other module).
  Answer: The three rules are in the text, and scenario 5 proves that "! Name" takes a header away.
- FRAME-001 | "it also collects the pages tests/proof/*/*.page.tsx" | R-06: Such a page does not build. react stands only in apps/portal/node_modules, not in the root, so from tests/proof it is not found. Tried in a copy of the repository: vite build stops with 'Rollup failed to resolve import "react/jsx-runtime" from tests/proof/look/cards.page.tsx'. The proofs of FRAME-001, FRAME-004 and LOOK-001 cannot run. With resolve.dedupe the same build passes (tried).
  Answer: apps/portal/vite.config.ts gets resolve.dedupe in CHECK-001, because the file belongs to that part.
- FRAME-001 | "Two parts that claim the same address stop the build with both names." | R-06: match(path) is a function that runs in the browser; import.meta.glob only collects files, and nothing runs match while building. apps/portal/vite.config.ts is only read, so no step can stop the build (scenario 3).
  Answer: A unit test asks all registered pages for all addresses and fails with both files.
- FRAME-001 | "a test page registered in the proof build" | R-06: The page itself (/proof) is in no list of files; only registry.mjs is new.
  Answer: The page is in the list of new files.
- CHECK-002 | "breakdowns only for the last 36 months, 16 quarters or 10 years" | R-04: The form v2 does not allow a shorter history: packages/semantic/src/published.ts:458 refuses a series whose number of values differs from that of periods. The rest must be filled with null, which saves nothing. Measured with the sample provider for the 78 indicators: totals 631 KB, breakdowns filled with null 1,040 KB, list 76 KB, together about 1.7 MB. Even without the nulls it is 1.12 MB, over the limit of 1,048,576. Scenarios 1 and 3 cannot both hold.
  Answer: Breakdowns only for Poland, one at a time. Measured again: 640 KB of totals, 80 KB of breakdowns, 75 KB for the list, together under 1 MB.
- DASH-005 | "/d/labour with stored files" | R-04: The table on the overview belongs to employment_rate (dashboards/domains/labour.yaml), which is not in the stored list. planCard (apps/portal/src/tpl/dashboard/build.ts:206-208) then gives "no data" for the whole card, and by the first rule of TRUST-006 it waits. Only the map of unemployment is shown: 1 card, 4 wait. (My first reading said two; that was wrong.) With employment_rate added, two cards come at once.
  Answer: The example says 1 card and 4 waiting; the last one adds arope_rate and has 2 cards.
- DASH-005 | "one line of TRUST-007 stands at the end" | R-01: It is open what the number counts. waiting (TRUST-006) also holds waiting tiles (4 of 5 on /d/labour) and the names of missing rows of a shown table, so its length is not the number of cards in the example.
  Answer: The line counts cards only. TRUST-006 gives that number beside the names, and TRUST-007 says so.
- DATA-017 | "The tests of the server part pass unchanged" | R-03: route() passing the bytes on contradicts it: apps/portal/server/published.test.ts:47 and others demand that route() gives back exactly the body (toEqual). When route() gives {body, bytes} these tests fail; published.test.ts is only read and query.test.ts is not named.
  Answer: publishedReader tells the number to a function it is given; route() and its tests stay as they are.
- PERSON-006 | "stands on every tile" | R-06: It stands only on KpiCard (home page, topic page). KpiTile on dashboards and on the page of an indicator (KpiRow.tsx:83, Indicator.tsx:448) has no star, and the list of favourites in "For you" draws FavButton itself, without value (ForYou.tsx:415). A favourite that is not among the five figures of the home page or in a topic never gets "seen", so PERSON-007 never reports it.
  Answer: The list of favourites on the home page shows value and period and writes them too, so every favourite is kept.
- OPEN-005 | "draws one chart without menu" | R-06: A registered page is drawn inside the frame with menu and header (FRAME-001), and page = {…} has no field to leave it out. apps/portal/src/tpl/TplApp.tsx also loads the list through /api first and puts "No data" in place of the page when that fails; without sign-in /api stays closed (ACCESS-011), so /embed shows menu and an error, never a chart.
  Answer: New issue FRAME-015: a page may say frame: false, and then nothing is loaded through /api. OPEN-005 waits for it.
- OPEN-002 | "/api/published/v2/catalog without sign-in" | R-04: ACCESS-004 does not check requests to the host localhost, where the server of the proofs stands. There this address answers 200, not 403, so closed.mjs is red.
  Answer: The proof uses the second name of the server, portal.test, where the sign-in is checked.
- ACCESS-011 | "/open/v1/indicators" | R-04: This issue comes before OPEN-002, which waits for it. The program under /open does not exist yet: the portal gives index.html with 200, no figures and no licence, and scenario 2 (gdp_nominal -> 404 "not published") cannot pass.
  Answer: ACCESS-011 proves only that the five addresses no longer lead to the sign-in; figures and licence are proven by OPEN-002.
- ACCESS-011 | "all values of v2/latest.json" | R-04: Short numbers stand in every program. In a live build of today 2.4 is found in 4 files of dist/assets, 5.9 in 1 and 1.1 in 2, and the guide carries samples of charts (packages/visuals/src/z/samples.ts). "0 found" can never be reached.
  Answer: The search takes values with at least five digits and the marks of ops/check-live-build.sh.
- CATAL-009 | "the build stops and names it" | R-06: apps/portal/vite-yaml.ts only parses; it stops for a fault of syntax, not for an empty field, and is only read. whyDifferent.ts runs in the browser, after the build.
  Answer: A unit test checks every entry.
- LOOK-002 | "did not load: page not found" | R-04: ops/a11y.mjs:161 writes 'page shows "<title>"' and is only read here; these words never come. The address /nic-takiego is also in no list, and as a listed page it would make the check red for ever.
  Answer: The example has the words that the program really writes, and a list of the test.

## Reading of the issues of release 6

On 28 December 2026 an AI session that did not write them read the 17 new issues of release 6 beside the 251 older ones and the program files. It found a fault in nine of them and none in eight. The corrections made after its 14 notes were checked by script only. EXPLOR-028 was added because of them.

- EXPLOR-026 | "stored population of PL by eurostat for 2022 taken out, for 2023 set to 0" | R-04: the view takes population_total from gus_bdl, its first source, so the example changes nothing.
  Answer: The address of the example names the source: src=population_total:eurostat.
- EXPLOR-026 | "815,000 ÷ 37,520,000 = 0.02" | R-04: for this address the divisor is 37,600,000 of gus_bdl.
  Answer: The same: the source stands in the address.
- ACCESS-013 | "When the call fails, the deploy stops with code 1." | R-02: the new rule stands already, so the next deploy sees no removal and never ends the sessions.
  Answer: On a failure the accounts of before are written back, so that the next deploy sees the removal again. One more scenario proves it.
- CHECK-034 | "the part of the key before the first \":\" and the heading of docs/runbook.md (CHECK-033) that belongs to it" | R-02: "sign-in:refused" and "sign-in:record" need two headings.
  Answer: A whole key goes before its part.
- CHECK-033 | "It has one heading of the second level for each case, with these exact words" | R-02: the alert of ACCESS-005, an address that answers without sign-in, has no case.
  Answer: A thirteenth case: "An address is open without sign-in".
- ACCESS-015 | "Today that is one: the outlines of the voivodeships in packages/visuals/src/z/polandMap.ts" | R-05: in release 6 there are also the borders of counties of CHART-014.
  Answer: Both are listed; the issue waits for CHART-014.
- DASH-034 | "on every page of a dashboard" | R-06: DashCard and DashboardView, which would have to change, are not in its files, because DASH-033 offers one step and only with the filter of areas.
  Answer: DASH-033 hands down a list of steps on every page and always draws the line, so DASH-034 only adds to the list.
- DASH-034 | "A card that compares areas but cannot follow gets the note" | R-01: cards that compare two periods are not named.
  Answer: They keep both periods and name them; one more scenario.
- EXPLOR-026 | "The source line names the sources of both figures" | R-06: a series has one source, and the canvas and the files read one source per indicator.
  Answer: EXPLOR-026 hands on the published series that were used; the new EXPLOR-028 writes the sources, licences and the draft mark from them.
- ACCESS-014 | "When Cloudflare answers 403, the alert has the key \"sign-in:record\"" | R-01: nothing says when this alert closes.
  Answer: Every day on which the record can be read reports it as good.
- ACCESS-014 | "with since, until, limit=1000 and page" | R-05: page belongs to per_page in the description of the interface.
  Answer: per_page is used; the trial by hand also shows whether every entry comes once.
- CHECK-031 | "ACCESS-014 is the first daily program that needs them" | R-07: it serves ACC-10, not the hourly check of DEL-07.
  Answer: ACC-10 belongs to another part, and an issue may name only requirements of its own. DEL-07 is the watch, whose daily run gets the key; the text names ACCESS-014.
- ACCESS-015 | "Development packages do not reach the reader and are not listed" | R-01: pptxgenjs names @types/node under dependencies.
  Answer: Everything under dependencies is listed, these two included.
- CATAL-011 | "\"Labour & income: Employment and unemployment\" or the title of that page in the file" | R-05: the page is called "Employment & unemployment".
  Answer: Corrected, without "or".

## Corrections of 29 December 2026: the shared chart library

The charts are drawn by the chart library of the lab (ADR-20). CHART-001 and CHART-006 to 010 divided files that now stand there, divided already; they are taken out. CHART-002, 003 and 015 stay here in a smaller form, because the library draws circles and any map already. CHART-005, 011, 012, 014 and 016 are built in the lab, and the issue here raises the commit and proves it. LOOK-007 is new: the five colours of series did not meet CHA-02. Its colours were searched by a program for every pair of lines and three kinds of colour blindness: the closest pair is 18.9 apart, today 12.9 (CIELAB). It waits for CHART-011, so that point shapes come first (dashes already mean a forecast). Seen on all pages on 29 December: dark text on the areas of series-1 and series-3 falls to 2.7 and 2.1 to 1, so the library has to choose the colour of that text first. A copied picture lost the colours of its legend with the new keys; apps/portal/src/tpl/ui/copy.ts is changed together with the raise. Paths and names were corrected in ACCESS-015, CHECK-003, CHECK-006, DASH-008, DASH-033, EXPLOR-008 and LOOK-002. Checked by script only.

## Corrections of 29 December 2026: the shared statistics

The methods of the analyses stand in the statistics of the lab, and new ones are written there; the pages, their words and their proof stay here. ANALYS-006 raises the commit for STL. ANALYS-017 is new and raises it for the six methods of ANALYS-008 to 013, which keep only their page and wait for it. ANALYS-007 and EXPLOR-025 name the functions in their text, because they can no longer be read here. Charts and statistics are one package, so every issue that raises the commit names it in both places. Checked by script only.

## Corrections of 29 December 2026: the shared Cloudflare setup

Since pull request 702, ops/ensure-platform.ts holds only settings, and the shared Cloudflare setup of the lab carries them out. ACCESS-001 to 004, ACCESS-011 and CHECK-012 now name the settings instead of the calls. ACCESS-013 becomes one line: the setup can already end the sessions of a removed account, puts the old accounts back when that fails, and is tested in the lab; the separate file ops/access/end-sessions.ts and its test are no longer needed.
