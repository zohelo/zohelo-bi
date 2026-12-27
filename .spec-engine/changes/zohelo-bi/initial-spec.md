# Initial specification: zohelo-bi

Step 2 of the design order. The skeleton is that of the framework's specification (`01_SRS_ISO29148.md`, after ISO/IEC/IEEE 29148): introduction, overall
description, then the product split into a **core** and **modules**, each with its **features**. The requirements come in the full specification, after the research.

Rules of this text: written only from the [input](input.md); every feature names where in the input it comes from; what the input does not say is marked `[UNRESOLVED]`.
Nothing is filled in from general knowledge. BI numbers are statements of the behaviour record (`.spec-engine/brownfield/`), Z numbers its mandatory elements, O and D numbers
decisions, § numbers sections of the input. States are those of 26 Dec 2026. Nobody approves this text: it names the parts to be researched.

## 1. Introduction

### 1.1 Purpose
zohelo-bi lets a business reader find, compare and understand public figures and take them to Excel or PowerPoint, without knowing an analytics tool.

### 1.2 Scope
In: showing published figures; finding, comparing, simple analyses, own views, export to Office; Polish and English.
Out: collecting and calculating the figures (they arrive as published files), a general BI tool, a free model builder, sample data in production, articles.
Goals, from the input: figures into Excel by copy and paste, charts that can be edited in PowerPoint, many charts on slides at once, own views put together (§5); simple in
front, powerful behind (§5); a subject is finished before the next begins (§5).

### 1.3 Words
Indicator: one published measure with its definition. Series: its values for one area, source and breakdown. Card: one chart or figure on a page. View: a chart with all its choices, kept in the
address. Collection: an ordered set of saved views. Draft: a figure published but not yet confirmed. Core: a part without which no page is correct or may be shown.
Module: a part that uses the core and could be left out without making another page wrong.

### 1.4 References
[input.md](input.md), the behaviour record, `docs/product-principles.md`, `docs/design-template.md`, `docs/dashboards.md`, `LIFECYCLE.md` of the framework.

## 2. Overall description

### 2.1 Product perspective
A running product, described on its own. It reads files published by another system through a written contract; that contract is an outside fact, not a part of this product.

### 2.2 Users
Business readers without experience in analytics tools. The owner as reviewer of new figures and as reader. Analysts and journalists. Readers with a phone, a keyboard or a screen reader.
Later: programs and other sites. How many readers, and when: `[UNRESOLVED]`.

### 2.3 Operating environment
A web page at one address on Cloudflare, with a small server part that reads. Widths 1440, 768 and 390. Microsoft Office on the reader's side. Which browsers and Office versions: `[UNRESOLVED]`.

### 2.4 Constraints
Only published figures in production. No write key. Rules in front, AI only on top. WCAG 2.2 AA. Sign-in for everybody until a security review. Behaviour is approved first, then built.

### 2.5 Dependencies
The published files, the query service used for the list of measures, Cloudflare, GitHub. What a reader sees when the files are not reachable: an error today (BI-34); what they should see: `[UNRESOLVED]`.

## 3. Core and modules

| Core: needed on every page | Modules: use the core |
| :--- | :--- |
| Published data | Home and hot topics |
| Trust in a number | Catalogue and indicator page |
| Charts | Dashboards |
| Frame and search | Explorer |
| Look and accessibility | Question box |
| Access and security | Analyses |
| Checks and delivery | Excel, PowerPoint and pictures |
| | Collections and saved views |
| | Personal layer |
| | Guide |
| | Public reading, API and embedding |
| | Example company dashboards |

## Module: Published data
Kind: core. Purpose: get the published figures to every page, correctly and quickly.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 1.1 | Read the published files through the portal's own address, with a check of their form | built | BI-20, BI-27, BI-28 |
| 1.2 | Copies of the published form that match the original | part | #345, BI-29 |
| 1.3 | Choose the right series: area, breakdown, source, unit, frequency | built | BI-32 |
| 1.4 | No sample data in production; sample data say so elsewhere | built | Z6, BI-17, BI-18 |
| 1.5 | Every source that publishes a figure can be shown, none is swapped | built | O31, #40 |
| 1.6 | Counties and communes | not built | §5 |
| 1.7 | Large selections beyond the limit of the query service | `[UNRESOLVED]`: figures come as ready files today, only the list of measures uses the service | #48, existing apps/portal/src/data |
| 1.8 | Keep the last good content while loading or when the source fails | part | BI-37, BI-34 |

Source: existing apps/portal/server, existing packages/semantic, existing apps/portal/src/data, issue #345, issue #39, issue #34, issue #40, issue #41, issue #42, issue #43, issue #44

## Module: Trust in a number
Kind: core. Purpose: a reader knows what a number means, how fresh it is and what it must not be used for.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 2.1 | Source, period, unit, definition and licence beside every figure | built | BI-77, BI-107 |
| 2.2 | "brak danych" where nothing is published, never an error or a zero | built | O40, #364 |
| 2.3 | Draft mark on every surface, also in what is copied or downloaded | part | §8, BI-55 |
| 2.4 | Different units, areas and sources are never mixed in silence | part | §8, BI-39 |
| 2.5 | Numbers, periods and changes in the reader's language; changes of rates in percentage points | built | #320, #324, BI-51 |
| 2.6 | Green and red only where the direction is agreed, and said in words | built | BI-52 |
| 2.7 | Say which date the data are from, since figures are revised | part: a date for the whole list, none per series; no mark for a revised figure | §5, existing apps/portal/src/tpl/explore |
| 2.8 | What to do with cards and pages that have no published figure | `[UNRESOLVED]` | §10 |

Source: existing apps/portal/src/tpl/format.ts, existing apps/portal/src/tpl/polarity.ts, issue #40

## Module: Charts
Kind: core. Purpose: one library that draws every chart the same way, correct and readable.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 3.1 | 48 chart types with written advice when to use each | built | BI-139, BI-143 to BI-190 |
| 3.2 | Charts fit their place, also on a phone, text at least 11 px | built | BI-136 |
| 3.3 | Read-out by pointer and keyboard; table form of every chart | built | BI-137, BI-138 |
| 3.4 | Maps of voivodeships | built | BI-140 |
| 3.5 | Maps below voivodeships | not built | §5 |
| 3.6 | Click on a chart to go one level down | not built | §5 |
| 3.7 | Wrong charts are not drawn: no second axis, no line over regions, no sum of averages | built | BI-103, §6 |

Source: existing packages/visuals, existing docs/chart-catalogue.md, existing docs/chart-library-proposal.md, existing docs/chart-looks-spec.md, existing docs/chart-catalogue-research.md

## Module: Frame and search
Kind: core. Purpose: the reader always knows where they are and finds things.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 4.1 | Side menu, header, footer, breadcrumb, not-found page | built | BI-40, BI-45 to BI-47 |
| 4.2 | One box to search the whole portal | built | BI-48, BI-72 |
| 4.3 | Polish and English | built | BI-44 |
| 4.4 | Every view is an address; old addresses still work | built | BI-42, BI-43 |
| 4.5 | Pages load only what they need | built | BI-41, §8 |

Source: existing apps/portal/src/tpl/shell, existing apps/portal/src/router.tsx, issue #24

## Module: Look and accessibility
Kind: core. Purpose: one calm look, usable by everybody.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 5.1 | One shared list of colours, type and components | built | BI-141, BI-203 |
| 5.2 | WCAG 2.2 AA on every kind of page, checked by script | built | Z1, BI-213, BI-214 |
| 5.3 | Everything done by dragging can be done by click and keyboard | built | §6 |
| 5.4 | Runs with real screen readers | built | BI-216 |

Source: existing packages/design-template, existing docs/design-template.md, existing tests/screen-reader

## Module: Access and security
Kind: core. Purpose: only the right people get in, and nothing can be harmed.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 6.1 | Sign-in on every address | built | Z5, BI-01 |
| 6.2 | Read keys only; harmful filter values have no effect | built | BI-08, D20 |
| 6.3 | Security headers, no indexing by search engines | built | BI-09, BI-10 |
| 6.4 | Independent security review and its repairs | not built | #36, #79, #80 |
| 6.5 | No package with a known serious fault | part | BI-16 |

Source: existing apps/portal/server, existing ops, issue #33, issue #36, issue #79, issue #80

## Module: Checks and delivery
Kind: core. Purpose: nothing broken reaches readers, and a fault is noticed.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 7.1 | Checks before every merge: types, tests, build, pages, accessibility | built | Z7, BI-05 to BI-214 |
| 7.2 | main cannot be changed without the checks | not built | #94, #70 |
| 7.3 | Automatic deploy after a smoke test of the build, release notes; after the deploy only the sign-in is looked at | part | BI-11, BI-12, BI-210 |
| 7.4 | No leftovers and dated reports; links resolve | built | Z3, Z4 |

Source: existing .github/workflows, existing ops, existing tests/ui, issue #24, issue #33, issue #70, issue #94

## Module: Home and hot topics
Kind: module. Purpose: say in a minute what is going on and where to go.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 8.1 | Box to ask or search first | built | BI-58 |
| 8.2 | "Na czasie": what people talk about, with the figures behind it, by period | built | O32, BI-61 to BI-69 |
| 8.3 | Key figures and what is new in the data | built | BI-65, BI-66 |
| 8.4 | For you: favourites, recent and recommended views | built | BI-63 |
| 8.5 | Hot topics also order the key figures and the recommendations | not built | #362 |
| 8.6 | Every featured view opens what it names | part | §8 |
| 8.7 | One layout and one background, chosen from three | part | BI-59, BI-60, BI-67, §10 |

Source: existing apps/portal/src/tpl/home, existing apps/portal/src/tpl/topics, existing docs/design-brief-user-layer.md

## Module: Catalogue and indicator page
Kind: module. Purpose: find an indicator and know everything about it.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 9.1 | List with search and filters kept in the address | built | BI-70 to BI-72 |
| 9.2 | Page of an indicator: facts, chart, comparisons, related indicators | built | BI-73 to BI-75 |
| 9.3 | How each source measures it, side by side | built | BI-76, #27 |
| 9.4 | Method, licence and a citation to copy | built | BI-77 |
| 9.5 | Actions next to every indicator: open, compare, export, keep | built | BI-79 |

Source: existing apps/portal/src/tpl/pages, issue #20

## Module: Dashboards
Kind: module. Purpose: the story of a subject on one page.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 10.1 | Dashboards written in readable files, checked by script | built | BI-81 to BI-84 |
| 10.2 | 13 subjects, each made after research with official thresholds | part: five by hand, eight as starters | §4, §5 |
| 10.3 | Every card has a published figure | part: at most 153 of 458 | §4 |
| 10.4 | Filters kept in the address, note on what a card cannot follow | built | BI-86, BI-88 |
| 10.5 | Scorecards against official thresholds | built | BI-92 |
| 10.6 | Unusual moves | built | BI-95 |
| 10.7 | List of all dashboards | built | BI-94 |
| 10.8 | How much of a dashboard has data is counted by the checks | not built | BI-96 |

Source: existing dashboards, existing docs/dashboards.md, existing docs/national-dashboard-research.md, existing docs/domain-labour.md, issue #22

## Module: Explorer
Kind: module. Purpose: build any view without knowing a tool.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 11.1 | Choose figures and breakdowns, get a sensible chart | built | BI-99 to BI-102 |
| 11.2 | Choose period, area, comparison, base year | built | BI-104, BI-105, BI-109, BI-112 |
| 11.3 | Suggestions by rules, reasons why a chart is not possible | built | BI-103, BI-111 |
| 11.4 | Undo, redo, clear, address holds the view | built | BI-98, BI-113 |
| 11.5 | The chart before the controls | part: on a phone yes, on a wide screen the controls stand above and beside it | §5, §8, existing apps/portal/src/tpl/explore |
| 11.6 | Many breakdowns in groups that can be found | not built | §5 |
| 11.7 | A forecast shown in the view | not built | §5 |

Source: existing apps/portal/src/tpl/explore, issue #21

## Module: Question box
Kind: module. Purpose: turn a question in plain words into a view.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 12.1 | Turn a question into a view by rules and say what was understood | built | BI-117 |
| 12.2 | An AI model for what the rules do not understand; rules stay as the fallback | not built, `[UNRESOLVED]` if ever | §5, §10 |

Source: existing apps/portal/src/tpl/ai, existing docs/ai-view-builder.md

## Module: Analyses
Kind: module. Purpose: answer common questions that need statistics, in a sentence and a chart.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 13.1 | Trend, season, forecast, two indicators, regions growing closer | built | BI-128 to BI-132 |
| 13.2 | Refuse with a reason when the data do not allow an answer | built | BI-133 |
| 13.3 | In constant prices; what a change is made of; what influences X; before and after a date; similar regions; how unequal; two scenarios | not built | §5 |
| 13.4 | Keep an analysis in a collection; show its sentence on a dashboard | not built | §5 |

Source: existing apps/portal/src/tpl/analysis, existing packages/stats, existing docs/analysis-design.md

## Module: Excel, PowerPoint and pictures
Kind: module. Purpose: the reader works on in the tools they know.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 14.1 | Copy figures and paste them into Excel; download as a workbook | built | BI-38, BI-54, BI-115 |
| 14.2 | Charts that can be edited in PowerPoint | built where Office can | BI-125 |
| 14.3 | Picture of a chart with its source | built | BI-54 |
| 14.4 | A whole dashboard to PowerPoint and Excel | not built | §5 |
| 14.5 | Proven in real Office on Windows | not built | §5 |

Source: existing apps/portal/src/tpl/pages, existing packages/semantic, existing docs/product-principles.md

## Module: Collections and saved views
Kind: module. Purpose: own views put together into a board or a story.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 15.1 | Save a view, put it into a collection | built | BI-118 to BI-121 |
| 15.2 | Arrange, add titles and notes | built | BI-122 |
| 15.3 | Show as a board or as slides, download as PowerPoint | built | BI-123, BI-124 |
| 15.4 | Own dashboard from saved views with shared filters | not built | §5 |
| 15.5 | Nothing is lost in silence when a collection or the list is full | not built | BI-120 |

Source: existing apps/portal/src/collections.ts, existing apps/portal/src/savedViews.ts, issue #25

## Module: Personal layer
Kind: module. Purpose: the portal remembers the reader.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 16.1 | Favourites and recent views in the browser | built | BI-50, BI-126 |
| 16.2 | The same on another device | not built | §5 |
| 16.3 | Watch a figure and get a message when it changes | not built | #47 |
| 16.4 | Roles, free and paid content | not built, `[UNRESOLVED]` if wanted | §10 |

Source: existing apps/portal/src/tpl/personal.ts, existing docs/design-brief-user-layer.md, issue #25

## Module: Guide
Kind: module. Purpose: help in plain words.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 17.1 | Pages on charts, numbers, method, accessibility and the look | built; in the menu for the owner only | BI-191 to BI-202, BI-45 |
| 17.2 | Help for a first visit, at the place where it is needed | part | §5, first wish of the owner |

Source: existing apps/portal/src/tpl/guide, existing docs/design-brief-user-layer.md

## Module: Public reading, API and embedding
Kind: module. Purpose: open the figures to everybody and to other programs.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 18.1 | Read without sign-in, with limits | not built, `[UNRESOLVED]` if and when | #49, §10 |
| 18.2 | Open API with a description | not built | #45 |
| 18.3 | A view inside another page | removed | §7, #25 |

Source: issue #23, issue #25, issue #45, issue #49

## Module: Example company dashboards
Kind: module. Purpose: show dashboards on made-up company data, apart from the public figures.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 19.1 | Made-up data kept apart and marked | not built, `[UNRESOLVED]` if it belongs here | #55, §10 |
| 19.2 | Own place in the menu | not built | #56 |
| 19.3 | Six example dashboards | not built | #57 |

Source: issue #28, issue #55, issue #56, issue #57

## 4. Not known yet

- Speed, number of readers and availability the product must bear: `[UNRESOLVED]`.
- Which quality characteristics matter most, with a number for each: `[UNRESOLVED]`; the research checks the ISO/IEC 25010 list from secondary pages.
- Where the input is silent: what is kept about a reader and for how long; going back to the version before; notice when the portal is down, slow or shows no figures; which pages
  are used; a calendar of coming publications for readers; sending a collection to someone else; a dark look. The research shows whether comparable products have them; that alone
  is not a reason for a requirement.
- The seven questions of section 10 of the input: `[UNRESOLVED]`; first research, then the owner.
