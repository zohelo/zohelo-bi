# Design: zohelo-bi

Step 6 of the design order. It says how the [specification](01_SRS.md) is built: parts, screens, data, decisions with their reasons. Section names are those of arc42, the levels of the
diagrams those of C4. What a script can check is in [design.json](design.json): which files belong to which part, what each part may use, and which files a program makes.

## 0. Weak points, first

1. **The pictures are arranged from today's portal with sample data.** They show the place and the words of things, not finished drawings. Numbers in them are invented.
2. **A key for our own checks is needed.** The checks after a deploy and every hour have to pass the sign-in. The owner makes that key once (section 7). Until then DEL-06, DEL-07 and the daily part of SEC-01 cannot run.
3. **"Revised" and counties depend on the published files.** Today's form has no field for the date of a change and no area below voivodeship. The portal shows both as soon as the files have them (ADR-6).
4. **24 imports in 8 files cross the borders between parts** (5.4). They do no harm today; the first issue that touches such a file repairs it.
5. **What was not tried:** ending the open sessions of the sign-in by script and reading its record (ADR-21), undoing a deploy by script, the season method on our own series, borders of counties in a size a phone can load. The first issue of each proves it.
6. **Not drawn:** the catalogue (only its first column and head change), the page of a hot topic, the list of all dashboards. They stay as they are.

## 1. Introduction and Goals

### 1.1 Requirements overview
19 parts, 78 features and 157 requirements in [01_SRS.md](01_SRS.md): 50 are built, 58 change, 49 are new. For each feature [feasibility.md](feasibility.md) says whether it is built, reused from another product of ours or taken from others. The design keeps what works. Nothing is rewritten for its own sake.

### 1.2 Quality goals, ranked

| Rank | Goal | What it means here | Requirements |
| :--- | :--- | :--- | :--- |
| 1 | Correct | no wrong, mixed or unmarked figure; no figure rather than a doubtful one | TRU, CHA-04, ANA |
| 2 | Clear without a manual | the answer first, then the evidence; three choices at first, the rest on request | HOM, DAS-03, EXP-05, USE |
| 3 | Work goes on in Office | what leaves the portal is right, editable and says where it comes from | OFF, COM |
| 4 | Always there | the last good figures stay, one broken card stays one broken card | DAT-05, FRA-08, DEL-06, REL |
| 5 | Easy to change | a change stays inside one part; files up to 500 lines | MNT-01 |

When two goals conflict, the higher one wins.

### 1.3 Stakeholders
See 1.5 of the specification.

## 2. Architecture Constraints

| Constraint | Consequence |
| :--- | :--- |
| Free plan of Cloudflare: 10 ms of computing per request, 100,000 requests a day | the server part passes files on and checks them; the browser calculates |
| Figures arrive as files in a written form that this product does not own | one part knows the form; what the files lack is not guessed |
| Public repository | no secret, no personal data, no description of an open weakness |
| No small tests are asked for (owner, 26 Dec 2026) | a change is proven in a real browser with stored files, see 8.6 |
| One environment, production | proof before the merge, check and undo after the deploy |
| No AI model in the running portal (owner, 26 Dec 2026) | written rules and a list of real questions |

## 3. System Scope and Context

### 3.1 Business context
A reader asks, looks, compares and takes figures to Excel or PowerPoint. The owner reviews. The figures come from published files.

### 3.2 Technical context

| Neighbour | Direction | How |
| :--- | :--- | :--- |
| Published files in Cloudflare R2 | in | S3 interface with a key that only reads |
| Cloudflare Access | in | sign-in of persons, one key for our own checks |
| Cloudflare Analytics Engine | out | counts of faults, no personal data |
| GitHub | both | code, checks, deploys, alerts as issues |
| Browser of the reader | out | pages; it also keeps what the reader keeps |
| Excel, PowerPoint | out | files made in the browser |

### 3.3 C4 Level 1: system context

```mermaid
C4Context
  title zohelo-bi and its neighbours
  Person(reader, "Reader", "business reader, analyst, journalist")
  Person(owner, "Owner", "reviews and decides")
  Person_Ext(dev, "Maintainer", "person or AI that changes the repository")
  System(bi, "zohelo-bi", "finds, compares, explains and exports published figures")
  System_Ext(files, "Published files", "figures in a written form")
  System_Ext(cf, "Cloudflare", "pages, sign-in, storage, counts")
  System_Ext(gh, "GitHub", "code, checks, deploys, alerts")
  System_Ext(office, "Excel and PowerPoint", "where work goes on")
  Rel(reader, bi, "asks and looks", "browser")
  Rel(owner, bi, "reviews drafts", "browser")
  Rel(bi, files, "reads", "HTTPS, key that only reads")
  Rel(reader, office, "opens exported files")
  Rel(dev, gh, "pull requests")
  Rel(gh, bi, "deploys and watches")
  Rel(bi, cf, "runs on")
```

## 4. Solution Strategy

1. **Keep the frame, the look, the charts and the explorer's engine.** They work. What changes is what stands in front.
2. **Correct before new.** The first release repairs mixed units, gaps, missing draft marks, empty cards and silent faults, in the shared parts, so that every page gets it at once.
3. **One place where parts register themselves** (ADR-2). A new page, menu entry, search result or card action is a file in the folder of its part.
4. **The browser keeps the last good answer** (ADR-3). No second store on a server.
5. **Everything that leaves goes through one door** (ADR-7): copy, file, picture, slide. That door adds title, source, licence, date, address and the word "draft".
6. **The portal checks itself** in production: after each deploy and every hour, with undo by script (ADR-9).

| Quality goal | Reached by |
| :--- | :--- |
| Correct | one function decides what may be compared; every page asks it |
| Clear | sentence from the figures first; choices folded; one home page |
| Office | one exporter, files opened again by a second program in the check |
| Always there | last good answer, fences around every card, undo |
| Easy to change | 19 parts with their own folders, borders checked by script |

## 5. Building Block View

### 5.1 C4 Level 2: containers

```mermaid
C4Container
  title Parts that run or store
  Person(reader, "Reader")
  System_Ext(r2, "Published files", "R2")
  System_Boundary(cf, "Cloudflare") {
    Container(acc, "Sign-in", "Access", "lets in allowed accounts and our own checks")
    Container(srv, "Server part", "Pages Functions", "passes published files on, counts faults")
    Container(web, "Pages", "static files", "the program of the portal")
    ContainerDb(cnt, "Counts of faults", "Analytics Engine", "kept three months")
  }
  System_Boundary(br, "Browser of the reader") {
    Container(app, "Portal", "React", "pages, charts, analyses, files for Office")
    ContainerDb(keep, "Kept in the browser", "local storage, cache", "views, collections, last good figures")
  }
  System_Boundary(gh, "GitHub Actions") {
    Container(chk, "Check", "Playwright", "proof before a merge, no production key")
    Container(dep, "Deploy", "Wrangler", "build, deploy, check, undo")
    Container(wat, "Watch", "Playwright", "every hour, opens alerts")
  }
  Rel(reader, acc, "signs in")
  Rel(acc, web, "lets through")
  Rel(app, srv, "asks for files")
  Rel(srv, r2, "reads")
  Rel(srv, cnt, "adds one")
  Rel(app, keep, "keeps and reads")
  Rel(dep, web, "deploys")
  Rel(wat, acc, "with its own key")
```

### 5.2 C4 Level 3: core

Core parts depend only on core parts. `~` stands for `apps/portal/src/tpl`. The full list of files is in `design.json`.

| Part | Does | Main places | New places |
| :--- | :--- | :--- | :--- |
| Published data | the one entry for figures, the form, last good answer, sample files | `apps/portal/src/data`, `apps/portal/server`, `apps/portal/functions/api`, `packages/semantic` | `apps/portal/src/data/parts`, `apps/portal/server/parts` |
| Trust in a number | words and marks beside a figure, what may be compared, what waits for data | `~/format.ts`, `~/polarity.ts`, `~/ui/KpiCard.tsx` | `~/trust` |
| Charts | the shared chart library of the lab with our map, words and rules (ADR-20), card, copy and workbook writer | `packages/visuals`, `~/chartData.ts`, `~/ui/copy.ts`, `packages/semantic/src/xlsx.ts` | `packages/visuals/src/parts`, `packages/visuals/src/maps`, `~/cards` |
| Frame and search | menu, header, addresses, languages, search, fences for faults | `~/shell`, `~/routes.ts`, `apps/portal/src/lang.ts` | `~/parts`, `~/faults`, `~/shell/css` |
| Look and accessibility | tokens, parts of the look, template | `packages/design-template`, `~/ui/blocks.tsx`, `ops/a11y*` | `~/ui/look` |
| Access and security | sign-in, rules for the browser, packages | `ops/ensure-platform.ts`, `apps/portal/public/_headers` | `ops/access`, `~/access`, `apps/portal/functions/_middleware.ts`, `apps/portal/public/_routes.json`, `docs/security-review.md`, `ops/daily/sign-ins.ts`, `apps/portal/public/licences.txt` |
| Checks and delivery | checks, deploy, undo, watch, tidy repository | `.github`, `ops`, `tests` | `docs/runbook.md`, `ops/checks/rules`, `ops/after-deploy`, `ops/watch`, `tests/proof/run`, `tests/proof/files`, `tests/proof/pictures` |

### 5.3 C4 Level 3: modules

A module may use every core part and the modules named here. No core part may use a module.

| Module | Main places | New places | May also use |
| :--- | :--- | :--- | :--- |
| Home and hot topics | `~/home`, `~/topics`, `~/pages/Home.tsx` | `~/home/parts` | Dashboards, Explorer, Question box, Collections, Personal layer, Catalogue |
| Catalogue and indicator page | `~/pages/Catalogue.tsx`, `~/pages/Indicator.tsx` | `~/catalogue`, `~/indicator` | Explorer, Collections, Personal layer, Excel and PowerPoint, Dashboards |
| Dashboards | `dashboards`, `~/dashboard`, `packages/semantic/src/dashboardsV3.ts` | `~/dashboard/parts`, `packages/semantic/src/dashboards`, `ops/daily/coverage.ts` | Explorer, Personal layer, Excel and PowerPoint, Collections |
| Explorer | `~/explore`, `~/pages/Explore.tsx` | `~/explore/parts`, `~/explore/page.tsx`, `~/explore/hints.yaml` | Question box, Excel and PowerPoint, Collections |
| Question box | `~/ai` | `~/ai/parts` | Dashboards, Explorer, Guide |
| Analyses | `packages/stats`, `~/analysis`, `~/pages/Analysis.tsx` | `~/analysis/parts`, `~/analysis/kinds` | Explorer, Collections, Excel and PowerPoint |
| Excel, PowerPoint and pictures | `~/ui/pptx.ts`, `~/explore/exportView.ts` | `~/office` | Explorer |
| Collections and saved views | `apps/portal/src/collections.ts`, `~/pages/Collection.tsx` | `~/collections` | Excel and PowerPoint, Explorer, Dashboards |
| Personal layer | `~/personal.ts`, `~/pages/ForYou.tsx` | `~/foryou` | Home, Dashboards, Explorer, Collections, Catalogue |
| Guide | `~/guide` | `~/guide/readers`, `~/guide/hints` | |
| Public reading, API and embedding | none | `apps/portal/server/open`, `apps/portal/functions/open`, `~/embed` | Excel and PowerPoint |
| Example company dashboards | none | `ops/checks/public-figures-only.ts` | |

```mermaid
flowchart TB
  subgraph core["Core"]
    DAT[Published data] --> TRU[Trust in a number] --> CHA[Charts]
    FRA[Frame and search] --- LOO[Look and accessibility]
    ACC[Access and security] --- DEL[Checks and delivery]
  end
  CHA --> EXP[Explorer]
  CHA --> DAS[Dashboards]
  CHA --> CAT[Catalogue and indicator]
  CHA --> ANA[Analyses]
  ASK[Question box] --> EXP
  EXP --> OFF[Excel, PowerPoint, pictures]
  DAS --> OFF
  EXP --> COL[Collections]
  ANA --> COL
  COL --> OFF
  DAS --> HOM[Home and hot topics]
  COL --> PER[Personal layer] --> HOM
  FRA --> GUI[Guide]
  OPN[Public reading, later]
```

### 5.4 Borders that today's code crosses

Found by the border check of the framework on all tracked files, 27 Dec 2026.

| Where | What is wrong | Repair | Release |
| :--- | :--- | :--- | :--- |
| `~/TplApp.tsx` (10 imports) | the frame names every page | pages register themselves (ADR-2) | 1 |
| `~/shell/AppShell.tsx`, `HeaderTools.tsx`, `search.ts` (8) | menu, account panel and search know guide, dashboards, visits and home variants | menu entries, search results and the panel are registered; the variants go with HOM-02 | 1 and 2 |
| `apps/portal/src/lang.ts` (1) | the choice of language reads a helper of saved views | the helper for browser storage moves to Frame and search | 1 |
| `~/ui/KpiCard.tsx` (1) | the tile knows the star for favourites | the star is given to the tile as a card action | 1 |
| `packages/semantic/src/index.ts` (2) | one entry hands out data and dashboards | dashboards get their own entry, `@zohelo/semantic/dashboards` | 1 |
| `~/pages/Dashboards.tsx` (2) | reads topics and the style of the home page | hot indicators come as a list from Published data; the style moves to Look | 2 |

### 5.5 Files over 500 lines
A list of samples or texts does not count (MNT-01): `dummyCatalog.ts`, `chartKinds.ts` stay. Each of the others is divided by an issue of its own that changes no behaviour, before the first issue that changes it:
`looks.ts` (2,097), `explore3.css` (1,745), `shell.css` (1,725), `guide.css` (1,669), `view.ts` (1,419), `home.css` (1,161), `Wells.tsx` (1,013), `Explore.tsx` (984), `explore.css` (942), `intent.ts` (926),
`build.ts` (911), `recipes.ts` (865), `Indicator.tsx` (771), `exploreState.ts` (619), `zt.css` (619), `dashboardsV3.ts` (595), `ComponentsPage.tsx` (581), `FieldList.tsx` (545), `Collection.tsx` (543), `ForYou.tsx` (511).

### 5.6 Places for new things

A part adds something by a file in its own folder. Nothing central has to be changed.

| What is added | Where | Who finds it |
| :--- | :--- | :--- |
| a page | `page.tsx` in a folder of the part: address, titles in both languages, place in the menu or none, `load` | the frame, when the portal is built |
| results for the one box | `search.ts` of the part: a function from words to at most 5 results | the frame |
| an action on a card or a view | `actions.ts` or `actions.tsx` of the part: name, when it fits, what it does | the card |
| what a part keeps in the browser and the reader may take along | `kept.ts` of the part: name, write, read | the file of a reader (COL-05) |
| a hint beside a control | `hints.yaml` of the part: key, both languages, page of the guide | the guide |
| a check of the repository | `ops/checks/rules/<name>.ts` with a function `check` that returns faults | the check of a pull request |
| a proof | `tests/proof/<part>/<name>.mjs` with a function `prove` that gets an open browser | `tests/proof/run`, the check of a pull request |
| a page that is opened after a deploy and every hour | `ops/watch/pages.yaml` | deploy and watch |
| a stored published file for proofs, good or broken | `tests/proof/files/<name>/`, at most 1 MB | the proofs |
| a dashboard | `dashboards/<subject>.yaml` | the portal, when it is built |
| a daily check of the running portal | a file in `ops/daily` | `ops/watch/daily.ts` |
| an analysis | a file in `~/analysis/kinds` | the page of analyses |
| a page only for proofs | `tests/proof/<part>/<name>.page.tsx` | the frame, only in a build for proofs |
| a question with its right answer | `~/ai/parts/questions.yaml` | the check of the question box |

## 6. Runtime View

### 6.1 A reader opens a dashboard

```mermaid
sequenceDiagram
  autonumber
  participant R as Reader
  participant A as Portal in the browser
  participant K as Kept in the browser
  participant S as Server part
  participant F as Published files
  R->>A: opens Labour and income
  A->>K: last good list and figures?
  K-->>A: yes, of 24 Oct
  A-->>R: page with these figures and their date
  A->>S: newer ones?
  S->>F: read (or answer kept for one hour)
  F-->>S: file
  S-->>A: file, checked against the form
  A->>K: keep as the last good one
  A-->>R: new figures in place, nothing jumps
```

### 6.2 The files cannot be read
Steps 1 to 4 are the same. The answer fails or breaks the form. The page keeps its figures and shows one line: "Showing the figures of 24 Oct 2026. New ones could not be read. Try again." It asks again by itself after 1, 5 and 15 minutes, then only when the
reader asks. The fault is counted once per page. When the answer is a redirect to the sign-in, the line says "You have been signed out" and offers to sign in; the address is kept.

### 6.3 A figure is not published
The dashboard file names an indicator that the list of indicators does not have. The part "Trust in a number" splits the cards of a page into "shown" and "waiting" before anything is drawn. Waiting cards take no place; the row closes up. One line says how many wait and opens their names.
A page with nothing to show leaves the menu; its address goes on working and says what is missing. When the figure is published, the next opening shows it; no change of the program is needed.

### 6.4 Two figures side by side

```mermaid
flowchart LR
  Q[Card, view, map, ranking or analysis] --> C{same unit?}
  C -- no --> S[left out and named, or two panels, or an index]
  C -- yes --> P{same kind of period?}
  P -- no --> N[matched by date; a missing period stays empty and is named]
  P -- yes --> D[drawn]
```

One function gives the answer for every page: `mayCompare(series)` in `~/trust`.

### 6.5 A dashboard to PowerPoint
The reader presses "Take along". The browser goes through the shown cards in their order, asks the exporter for one slide each (editable chart where Office has that chart, otherwise a sharp picture), adds title slide and sources, shows "7 of 12", and saves the file. A card that fails
becomes a slide with its title and the sentence what went wrong; the deck is still made.

### 6.6 A merge goes live

```mermaid
sequenceDiagram
  autonumber
  participant M as Merge to main
  participant D as Deploy
  participant C as Cloudflare Pages
  participant W as Page check
  M->>D: starts
  D->>D: build, no sample data inside
  D->>C: new deployment
  D->>W: open the pages of the list with the check's own key
  alt every page shows a figure
    W-->>D: good
    D->>D: release note
  else one page does not
    W-->>D: which page, picture
    D->>C: put the deployment before back
    D->>W: open the pages again
    D->>M: one issue with the picture and the cause
  end
```

### 6.7 Every hour
Watch opens the pages of the list, asks for the list of indicators and reads the date of the newest figures. It keeps the last result in the issue itself. The second failure in a row opens one issue per cause; the next good run closes it.

## 7. Deployment View

| Place | What runs there | How it gets there |
| :--- | :--- | :--- |
| Own computer or cloud session | the portal with sample or stored files | from the repository |
| GitHub Actions: Check | the proof of a pull request, **no production key** (ADR-10) | the pull request |
| GitHub Actions: Deploy | build, deploy, page check, undo | a merge to `main`, one at a time |
| GitHub Actions: Watch | hourly check, daily comparison of the form, weekly speed | the newest `main` |
| Cloudflare Pages | pages and server part, `bi.zohelo.com` | Deploy |

**What needs the owner's hand once:** a service token of Cloudflare Access for our own checks (free), stored as `PORTAL_CHECK_CLIENT_ID` and `PORTAL_CHECK_CLIENT_SECRET` in this repository, and the rule for `main` (DEL-02) in the settings of GitHub.
All allowed names of keys are in `design.json`; a new one is the owner's decision. `STORAGE_LAKEHOUSE_CATALOG_READ_TOKEN` is no longer needed after DAT-02.

## 8. Crosscutting Concepts

### 8.1 Screens and their states

Pictures: [`screens/`](screens). Look, letters and colours are today's. Words in the pictures are English; every page exists in Polish as well.

| Screen | Address | Shows and does | Empty | Loading | Fault |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [Home](screens/home-figures.png), [on a phone](screens/home-phone.png) | `/` | a small box to ask, five key figures judged by EU limits, hot topics, new and coming figures, For you | a block without figures or topics is not there | the box works at once; grey shapes below | last good figures with their date; the box works |
| [Dashboard](screens/dashboard.png) | `/d/<subject>[/<page>]` | the question, the answer in one sentence, the most important chart first and largest, then key figures; "Take along"; one line for what waits | not in the menu; the address says what is missing and where figures are | grey shapes in the final size | [a card says so, the others stay](screens/states.png) |
| [Explorer](screens/explorer.png), [on a phone](screens/explorer-phone.png) | `/explore?…` | What, Where, When; the whole chart; kind of chart; "More choices" opens today's fields and looks beside the chart | five examples | old chart stays, a line says "loading" | reason and what to choose instead |
| [Indicator](screens/indicator.png) | `/kpi/<key>` | latest value with "revised" and "draft", history, comparisons, method, licence, citation; explorer, compare, take along | "No figures are published for this yet" | grey shapes | part by part |
| [Analyses](screens/analyses.png) | `/analizy?…` | eleven questions, one indicator, one sentence with chart, facts, cautions, method | example | "working it out" after 1 second | [the reason, no number](screens/states.png) |
| [Collection](screens/collection.png) | `/kolekcje/<id>` | charts with titles and notes, filters for all, board or slides, send, save as a file, PowerPoint | how to add the first view | chart by chart | the chart that failed is named |
| [For you](screens/foryou.png) | on `/` | favourites that changed since the last visit with old and new value, saved views, collections, often visited | invitation to choose topics | grey shapes | the list stays without values |
| [Guide](screens/guide.png) | `/przewodnik` | six pages for readers first, pages for whoever builds the portal below | | | |
| Catalogue | `/catalogue` | as today; plain name first, head stays visible | "No indicator for these filters", offers to clear | grey rows | last good list with its date |
| [What is missing or wrong](screens/states.png) | everywhere | eight cases with their words | | | |

Behaviour that holds everywhere: a state has a word and never only a colour; waiting shows after 1 second; nothing on the page moves when figures arrive; every drag has a click and a key; the address keeps the view.

### 8.2 Data model

**Read:** list of indicators, series, latest values, calendar, topics, in the published form v2. Nothing is written back.

**Kept in the browser.** The list in the guide is made from this table.

| Name | Content | Limit | When full |
| :--- | :--- | :--- | :--- |
| `zohelo-bi.favourites.v1` | favourites, with the last value seen and the limit a reader has set | 50 | the reader is told |
| `zohelo-bi.visits.v1` | visited pages with a count | 100 | the least used goes; the only list that forgets, and the guide says so |
| `zohelo-bi.saved-views.v1` | saved views | 50 | the reader is told |
| `zohelo-bi.collections.v1` | collections | 20, with 30 views each | the reader is told |
| `zohelo-bi.interests.v1`, language, state of the menu | choices | one each | |
| cache `zohelo-bi.figures` | last good files | 50 MB | the least used file goes |

**File of a reader** (COL-05): `zohelo-bi-<date>.json` with `version: 1`, `collections`, `saved_views`, `favourites`. Reading back adds what is new, by address; it never overwrites. An unknown version is refused with a sentence.

**Address of a sent collection** (COL-06): `/kolekcje/odbierz#c=<compressed text>`. The part after `#` is not sent to the server. Up to 8,000 characters; above that the reader is offered the file.

**A dashboard file** gets two new fields: `question` (both languages) and `answer` (a list of sentences with a condition each, the first that is true is shown). A sentence uses only values of cards on the page: `{employment.value}`, `{employment.met}`. When a value is missing the sentence is left out.

### 8.3 Errors, retries and alerts

| Kind | Example | What happens | Who acts |
| :--- | :--- | :--- | :--- |
| passes by itself | no connection for a moment | last good figures, three tries | nobody |
| file breaks the form | a field is missing | refused, last good figures, counted; the message names file and place in the log, not on the page | maintainer |
| one card breaks | a chart cannot be drawn | fence around the card, "try again", counted | maintainer |
| a deploy is bad | a page without a figure | undone by script, one issue | maintainer |
| figures are old | newer than 9 days expected | one issue | maintainer |
| signed out | after 24 hours, or when an account was taken off the list | line with a way to sign in | reader |
| many refused sign-ins | more than 10 in a day | one issue with numbers only | owner |

What is counted: name of the page, name of the card, kind of fault, version. Never: account, address with its choices, words of a question.

### 8.4 Security and access

- **Sign-in** stands in front of every address; the check asks each address of the route list without sign-in, before a merge for the list and after a deploy on the live names.
- **Sessions** last at most 24 hours. When a deploy finds an account that is no longer on the list, it ends all open sessions of the portal; everybody else signs in once more (ADR-21).
- **Connections** are encrypted; an address asked without encryption is led to the encrypted one by Cloudflare.
- **Licences** of everything that reaches the reader stand in `/licences.txt`, made by `ops/access/licences.ts`.
- **Keys** only read, and only the published files. No key reaches the browser. Checks of pull requests get none.
- **Browser rules** (`_headers`): scripts, letters and data only from our own address; pictures also from data made in the page; no plug-ins, no framing, forms only to ourselves. Styles set in the page by the chart code are allowed, scripts in the page are not.
- **Input** from an address is compared with the list of indicators, areas and choices; what is unknown is ignored and said. Text of a reader is shown as text, never as page code, also when it comes from a file or a sent link.
- **Exports** defuse text that could act as a formula.
- **Packages** are fixed to a version; a pull request that brings a known high or critical fault is refused (`bun audit`).
- **Opening** without sign-in is not prepared by any switch in the code; it is a change of its own after ACC-07.

### 8.5 Language and accessibility
Texts of a screen stand in both languages side by side in the file of the screen. Names of indicators and areas come from the files. WCAG 2.2 AA is checked by script on every kind of page and in the states of 8.1; two screen readers run when pages or charts change.

### 8.6 How a part is proven
A proof is a small program that opens the portal in a real browser with **stored published files** and reads the page: exact numbers, words, marks and what is not there. It is the portal as it goes live, not sample mode. Broken, late and missing files are stored beside the good ones.
Exported files are opened again: workbooks and slides by reading their content and by LibreOffice. Pictures of twelve screens are compared with approved ones in one fixed environment. Existing small tests stay and must pass; new ones are not asked for.

## 9. Architecture Decisions (ADRs)

The architect decided these; the owner can overrule any of them. Accepted ones are entered in `docs/decisions.md` by the issue that builds them.

### ADR-1 Figures come only from the published files
- **Decision.** The route that asks the query service for the list of measures goes, with its key, and the check that used it. The older routes nobody uses go as well.
- **Why.** No page calls them, and each is one more thing that can break or leak. Read in the code on 26 Dec 2026.

### ADR-2 Parts register themselves
- **Decision.** The frame collects `page.tsx`, `search.ts` and `actions.ts` by their name when the portal is built (`import.meta.glob` of Vite).
- **Why.** The core must not name modules; a new page changes no shared file.
- **Consequence.** A wrong file shows only in the build, so the check lists all registered pages and compares them with the menu.

### ADR-3 The last good figures stay in the browser's cache
- **Decision.** Each good answer is kept with its date in the Cache interface of the browser, up to 50 MB. The page shows it first and then asks.
- **Other ways looked at.** A copy on the server: a second store with a key that writes. A service worker: also covers pages, but a wrong one is hard to take back.
- **Consequence.** A reader who opens the portal for the first time during a fault sees a message.

### ADR-4 The size of an indicator is known before it is loaded
- **Decision.** The server part passes the size of the file in a header; the browser stops before reading the content when it is over 5 MB and asks the reader.
- **Why.** Dividing files on the server costs more than the 10 ms of the free plan. Files by area level would be a change of the published form; when it offers them, the portal takes the level it needs.

### ADR-5 One function decides what may stand together
- **Decision.** `mayCompare` in `~/trust` gets series and answers "yes", "only as panels or index" or "no", with a sentence. Rankings, maps, tiles, scorecards, reference lines, analyses and exports ask it.
- **Why.** Today each page decides for itself, and they differ (BI-39, BI-93).

### ADR-6 Marks come from the files, never from our own memory of the past
- **Decision.** "Revised" is shown when the published series says so. "Changed since your last visit" compares with the value the reader saw, and claims nothing about the reason unless the file gives one.
- **Why.** A figure can change for many reasons. Guessing would be a wrong statement about a publisher.
- **Consequence.** Until the form has such a field TRU-04 shows nothing. The issue for it is proven with a stored file.

### ADR-7 One door for everything that leaves
- **Decision.** `~/office` gets a view or a list of views and makes the clipboard, workbook, picture or deck. Pages do not write files themselves. The two libraries stay: our own small workbook writer, extended to several sheets, and `pptxgenjs`.
- **Why.** The draft mark was forgotten in exports because there are several ways out.

### ADR-8 The sentence of a dashboard is written by rules in its file
- **Decision.** `question` and `answer` in the dashboard file, conditions on published figures and official thresholds. The check fills every sentence with stored figures and refuses one that can never be true or that lacks a last sentence without condition.
- **Why.** The owner can read and correct it. No model writes statements about figures.

### ADR-9 The portal checks and undoes its own deploys
- **Decision.** After each deploy a browser opens the pages of a list with a service token of Cloudflare Access. When a page has no figure, the script asks Cloudflare to put the production deployment before back. The same list is opened every hour.
- **Facts.** Cloudflare can return to any production deployment that is not deleted; deployments older than 30 days are deleted, except the 100 newest (documentation, read 27 Dec 2026). A service token needs a policy of the kind "Service Auth".
- **Not proven.** The call was not tried on this project. The first issue tries it on purpose with two equal deployments.

### ADR-10 A pull request is checked without production keys
- **Decision.** The check uses stored files. What needs live files (one series per source, the comparison of the form) runs in Deploy before the deployment and in Watch.
- **Why.** Code that nobody has approved yet must not run beside keys. It also makes the check quicker and independent of the store.
- **Consequence.** A fault that shows only with live files is found before the deployment and not before the merge.

### ADR-11 Undo is by version, not by change
- **Decision.** The script puts the last good deployment back; the repair is a new pull request. `main` is not changed by the script.
- **Why.** History stays readable, and the next deploy brings the repair.

### ADR-12 Season with STL
- **Decision.** The statistics of the lab, which `packages/stats` hands out, get the season-trend method STL in its robust form in place of the classical one; the forecast keeps its method and its comparison with the simple one.
- **Why.** The research (R-128, R-129) names it as the method that a single unusual value does not upset. It is textbook mathematics and needs no package.
- **Not proven.** On our series; the first issue compares both on stored series with a known season.

### ADR-13 Six new analyses, each by a textbook rule
- **Decision.** Constant prices: value times index of the base year divided by index of the year. Change made of parts: difference of each part, only for units that add up. Similar regions: distance over standard values of the named indicators. Inequality: Gini coefficient over regions, weighted by
  population, for values that are not negative. Before and after: the forecast from the time before, with its band, against what happened. Scenarios: the last value carried on with two yearly rates that the reader sets.
- **Why.** Each can be checked by hand, and each has a sentence that says what it does not prove.

### ADR-14 Counties: names from the files, borders from the state register
- **Decision.** Search and choice use the names in the published files. Borders come once from the state register of borders (PRG at geoportal.gov.pl), made simple, one file per voivodeship, loaded only when a map of counties is shown. The files stand in the chart library of the lab, beside its map of Poland.
- **Not checked.** The terms of the register and the size after simplifying. The issue starts with both, and stops when the terms do not allow it.

### ADR-15 Collections travel as a file or inside a link
- **Decision.** See 8.2. No store on a server.
- **Why.** Accounts mean personal data and cost. A link that carries the content needs neither.

### ADR-16 One home page
- **Decision.** "Figures first", chosen by the owner on 27 Dec 2026: a small calm box, then five key figures, hot topics, new and coming figures, For you. The other layouts, backgrounds and their switch are removed.
- **Colour.** A key figure that stands beside an official limit is coloured by that limit (met or not met, also said in a word); its change stays grey. A figure without a limit keeps the colour of its change. Today and in the picture the colour follows the change, so a budget balance of -7.9% stands green beside a limit of -3%. That is misleading and is corrected with HOM-02.

### ADR-17 The explorer shows three choices and folds the rest
- **Decision.** What, Where, When and the kind of chart stand above the chart. "More choices" opens a panel at the side with today's fields, wells, looks and settings; the chart keeps its place and size while the panel is open.
- **Why.** Good practice starts with a few important choices (R-107) and does not move the page while the reader chooses (R-109). The engine behind it does not change.

### ADR-18 Three browser engines
- **Decision.** The proofs run in Chromium for every pull request, and the proofs of pages also in Firefox and WebKit, in parallel jobs.
- **Limit.** WebKit in the check is not Safari on a Mac; the difference is accepted.

### ADR-19 Pictures are compared in one fixed environment
- **Decision.** Twelve pictures are made in the same container image and compared with approved ones (`pixelmatch`). A difference is shown in the pull request and has to be accepted by a new approved picture in the same pull request.

### ADR-20 The tools stay
- **Decision.** React, Vite, TypeScript, our own chart library, Cloudflare Pages, GitHub Actions. No chart library from outside, no database, no state library.
- **Changed on 29 December 2026.** Our chart library moved to the lab, where all products of the owner can use it: [`charts/` in rutkala-lab/spec-engine-template](https://github.com/rutkala-lab/spec-engine-template/tree/main/charts), as the package `@rutkala-lab/parts` at the commit named in `packages/visuals/package.json`. What every product can use is built there, and an issue here raises the commit. What belongs to zohelo stays in `packages/visuals`: the map and names, which lines are kept, which map fits a figure.
- **Why.** No requirement needs another one, and 48 types of charts with tables exist.

### ADR-21 Sessions and the record of sign-ins stay with Cloudflare Access
- **Decision.** The deploy compares the allowed accounts of the running rule with the new list. When one is gone, it calls "revoke_tokens" of the portal, which ends all its sessions. Once a day a script reads the record of the sign-in ("access_requests"), counts, and prints numbers only.
- **Why.** Ending one person's sessions needs a wider key; ending all of them needs only the right to change the sign-in, which the deploy has, and costs each reader one sign-in. The record holds accounts, so it is not copied into a public repository.
- **Facts.** Both calls stand in Cloudflare's description of its interface (read 28 December 2026). The free plan keeps the record for 24 hours, so a count once a day misses nothing.
- **Not proven.** Whether the deploy key may read the record ("Access: Audit Logs Read"), and whether attempts of accounts that are not on the list are in it. The issue starts with both and says what it found.

### ADR-22 A click on a mark sets a filter of the page
- **Decision.** The menu of a mark (CHART-016) gets the step "Show everywhere on this page". It writes the area into the filter that exists, `geo`, or the period into a new one, `at`. Cards that compare areas show that period; cards over time keep their course and say that they do not follow it.
- **Why.** One menu for a mark in the whole portal, and an address that opens the same view again.

### ADR-23 Three fixed calculations
- **Decision.** `calc=ratio`, `calc=difference` or `calc=per-person` in the address of the explorer. The result is worked out in the browser from the two published series, period by period, before the view is built. Difference only for the same unit; per person only for yearly totals, with the published population of the same area and year.
- **Why.** These can be checked by hand. No formula language: see the specification.

### ADR-24 The running of the portal is written down once
- **Decision.** `docs/runbook.md` has one heading per case. `ops/watch/alert.ts` puts the link to the heading into every alert, and a rule of the check refuses an alert without a heading.
- **Why.** Steps that nobody finds at the right moment do not help.

## 10. Quality Requirements

| Quality | Scenario | Measure | How it is proven |
| :--- | :--- | :--- | :--- |
| Correct | an indicator in złoty and one in percent are put into one ranking | not drawn together, sentence shown | proof with stored files |
| Correct | March is missing in a monthly series | no season, March is named | proof |
| Clear | a new reader looks for a named figure | under 1 minute in 4 of 5 trials | five people (GUI-04) |
| Office | a deck of 20 slides | 15 seconds, opens without a repair message | proof, LibreOffice, one opening by a person |
| Always there | the store does not answer | last figures with their date within 2.5 seconds | proof with a server that is silent |
| Always there | a bad deploy | version before back within 10 minutes | tried once on purpose |
| Fast | first opening of a main page | 2.5 s, 200 ms, 0.1 (SPD-01) | script, three of four openings |
| Small | program of the first page | at most 300 KB sent; 131 KB for the largest file today | build check |
| Easy to change | a new page | no file outside its part changes | border check |

## 11. Risks and Technical Debt

| Risk or debt | What we do |
| :--- | :--- |
| Most dashboard cards have no published figure | hide, count, show the count to the maker; remake a dashboard only when half of its figures exist |
| The published form changes | daily comparison, alert with names of fields |
| Storage of the browser is deleted | say so, file, link |
| The free plan becomes too small | 100,000 requests a day are about 5,000 visits of 20 files; files are kept for an hour |
| One key less secure than a person's sign-in | the check's key only reads pages, is stored only in GitHub, ends after a year |
| Checks take up to 40 minutes today | jobs side by side; without live files the longest wait goes |

## 12. Glossary
See 1.9 of the specification. In addition: **proof**, a program that shows a requirement in a browser; **fence**, a border around a card that keeps a fault inside; **registered**, found by its file name when the portal is built.
