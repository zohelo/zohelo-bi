# Software requirements specification: zohelo-bi

Step 5 of the design order. It says what the whole product does and how well, not how it is built. Section names follow the framework's skeleton
(clause 9.6 of ISO/IEC/IEEE 29148:2018); core, modules and features are those of the [initial specification](initial-spec.md).

How to read a requirement. **built**: the product does it today, the record is in `.spec-engine/brownfield/`. **change**: it exists, but not like this.
**new**: it does not exist. Sources: R-n is a finding of the [research](research.md); "issue" is an issue of this repository; "existing" is something in this
repository or a number of the behaviour record; "owner" is a decision of the owner; "proposal" is the architect's own idea, or a number the architect chose.

## 1. Introduction

### 1.1 Purpose
zohelo-bi is a web portal in which a business reader finds, compares and understands public figures and takes them to Excel or PowerPoint, without knowing an analytics
tool. The problem it solves: public figures are spread over many publishers and tools made for analysts, and what a reader finds there cannot be put into a slide or a sheet
without redrawing it.

### 1.2 Scope
In: showing published figures; finding, comparing, ready analyses; own views and collections; export to Office; Polish and English.
Out: collecting and calculating the figures (they arrive as published files), a general BI tool, a free model builder, machine learning, articles, made-up company data.
Goals: every figure shown can be trusted and traced; a reader finds a figure and has it in Excel or on a slide within two minutes; each subject answers its main question
on its first screen; nobody needs a manual.

### 1.3 Product perspective
A running product that is being completed. It reads files that another system publishes through a written form; that form is an outside fact. It runs at Cloudflare, with a
small server part that only reads. There is one environment; production is also the place to test, until the first official release.

### 1.4 Product functions
Core, needed on every page:
1. Published data: gets the figures to every page.
2. Trust in a number: says what a figure means, how fresh it is and where it comes from.
3. Charts: draws every chart the same way, correct and readable.
4. Frame and search: the reader knows where they are and finds things.
5. Look and accessibility: one calm look, usable by everybody.
6. Access and security: only the right people get in.
7. Checks and delivery: nothing broken reaches readers.

Modules, which use the core:
8. Home and hot topics: what is going on and where to go.
9. Catalogue and indicator page: find an indicator and know everything about it.
10. Dashboards: the story of a subject.
11. Explorer: build any view.
12. Question box: a question in plain words becomes a view.
13. Analyses: common questions that need statistics.
14. Excel, PowerPoint and pictures: work goes on in the tools the reader knows.
15. Collections and saved views: own views as a board or a story.
16. Personal layer: the portal remembers the reader.
17. Guide: help in plain words.
18. Public reading, API and embedding: open to everybody, later.
19. Example company dashboards: kept out; the rule that keeps them out.

### 1.5 User characteristics

| User | What they want | What they may do |
| :--- | :--- | :--- |
| Business reader without training in analytics | a figure, a comparison, a slide | read and export everything published |
| Analyst or journalist | the exact definition, the source, the data behind a chart | the same |
| The owner as reviewer | to see every figure from the store as readers will, drafts included, and what is still missing | the same, and the pages for the maker |
| Reader with a phone, a keyboard or a screen reader | the same content | the same |
| Whoever maintains it, a person or an AI | clear rules, one place per fact | change the repository through pull requests |
| The public and other programs, later | to read without sign-in | nothing yet |

### 1.6 Limitations
- Only published figures; what is not published is not shown and not guessed.
- Read keys only. No secrets in the browser or in the repository, which is public.
- The question box works by written rules, without an AI model (owner, 26 Dec 2026).
- Free services first; anything paid is the owner's decision.
- What the reader keeps lives in their own browser until the owner decides on accounts.

### 1.7 Assumptions and dependencies
Confirmed by the owner: production is also the test place for now; no set of small tests; made-up data never in production; charts without published figures are hidden, one line
names what is waiting (26 Dec 2026).
Needed from outside: the published files, Cloudflare, GitHub. When the files cannot be read, the last good answer stays with its date (DAT-05).

### 1.8 Apportioning of requirements
Nothing is dropped, only ordered. Inside every release the core comes first. The backlog fixes the exact content.

| Release | What the reader gets | Mostly from |
| :--- | :--- | :--- |
| 1. Right | no wrong or unmarked figure, nothing empty, a fault is noticed and undone | Published data, Trust in a number, Charts, Checks and delivery |
| 2. Clear | one home page, subjects that answer a question, the chart first, a guide for readers | Home, Dashboards, Explorer, Guide, Question box |
| 3. Take away | whole dashboards to PowerPoint and Excel, collections that can be kept and sent | Excel, PowerPoint and pictures, Collections |
| 4. Understand | more analyses, one level down by a click, counties | Analyses, Charts, Explorer |
| 5. Open | security review; then, after a new yes of the owner on the day, reading without sign-in, an address for programs and charts on other sites | Access and security, Public reading |
| 6. Complete | what the comparison with the standard elements of a BI portal showed to be missing ([elements.md](elements.md)); it does not wait for release 5 | Access and security, Checks and delivery, Dashboards, Explorer, Personal layer, Catalogue |

### 1.9 Definitions

| Word | Meaning |
| :--- | :--- |
| Indicator | one published measure with its definition |
| Series | its values for one area, source and breakdown, over time |
| Draft | a figure that is published for review and not yet confirmed |
| Card | one chart or figure on a page |
| View | a chart with all its choices, kept in the address |
| Collection | an ordered set of saved views |
| Subject | one of the 12 topics with a dashboard; the national summary is the 13th dashboard |
| Published form | the written description of the published files |
| Maker | the owner, or whoever builds the portal |

## 2. References
- [input.md](input.md): review of the repository and all issues. [initial-spec.md](initial-spec.md). [research.md](research.md): 181 findings. [questions.md](questions.md): answers of the owner.
- `.spec-engine/brownfield/bi-portal/`: record of today's behaviour. `docs/product-principles.md`, `docs/design-template.md`, `docs/dashboards.md`, `docs/chart-catalogue.md`, `docs/analysis-design.md`.
- Rules that apply are listed in 3.7.

## 3. Specified requirements

### 3.1 External interfaces
- **Persons.** One web address after sign-in, with ten kinds of pages, in Polish and English. Pictures of the changed screens come with the design.
- **Published files.** Read through the portal's own address and checked against a copy of the published form.
- **Office.** Workbooks for Excel and slides for PowerPoint; tables on the clipboard.
- **Alerts to the maker.** Issues in this repository.
- **Hardware.** Not applicable: a browser is enough.

### 3.2 Functions

#### Core: Published data

##### Feature: One address for all figures

- DAT-01 Every page gets its figures through one entry of the portal, which reads the published files and checks required fields and types. A file that breaks the form is refused, and the message names the file and the place in it.
  Status: built
  Source: R-1, existing BI-03, existing BI-20, existing BI-21, existing BI-23, existing BI-25, existing BI-24, existing BI-27, existing BI-28, existing BI-30, existing BI-31
- DAT-02 The portal needs only the published files. Addresses that no page uses, with their keys, do not exist.
  Status: change
  Source: R-5, existing .spec-engine/backlog/questions.md, existing BI-22, issue #34, issue #39, proposal

##### Feature: The published form, kept equal

- DAT-03 The copies of the published form are equal to the original. A script compares them once a day and before every merge; a difference opens one alert that names the files and the fields.
  Status: change
  Source: R-6, issue #345, existing BI-29

##### Feature: The right series

- DAT-04 For a chosen indicator, area, breakdown and source the portal shows that series and no other. When a source has no such series the reader is told; no other source, unit or frequency takes its place unnoticed.
  Status: change
  Source: existing BI-32, existing BI-35, existing BI-39, owner https://github.com/zohelo/zohelo-bi/blob/main/docs/decisions.md

##### Feature: The last good content

- DAT-05 While new figures load, or when they cannot be read, the page shows the last ones it had, with their date and a line that says so. Only a reader who never opened the portal before sees a message instead of figures, and it offers to try again.
  Status: change
  Source: R-4, existing BI-34, existing BI-37, existing BI-33
- DAT-06 When the file of the latest values cannot be read, the page says that latest values are missing; it does not look as if none existed.
  Status: change
  Source: existing BI-33

##### Feature: No made-up figures

- DAT-07 A production build that holds sample data is refused. Where sample data are used, in previews and checks, every page, export and citation says so.
  Status: built
  Source: issue #40, existing BI-02, existing BI-17, existing BI-18, existing BI-19

##### Feature: Large selections

- DAT-08 A view that needs more than 96 series is not loaded; the reader sees how many it needs and which choice to narrow.
  Status: change
  Source: R-3, existing BI-108
- DAT-09 No page loads more than 5 MB of figures without asking. A larger indicator is loaded in parts by area level, or the reader is told its size first.
  Status: new
  Source: R-1, R-3, existing apps/portal/src/data/live.ts, proposal

##### Feature: Counties and communes

- DAT-10 Where counties or communes are published, they can be found by name with their voivodeship, chosen and compared like other areas. Where they are not published, the choice is not offered.
  Status: new
  Source: existing docs/design-brief-user-layer.md, R-3

##### Feature: Every source, checked

- DAT-11 For each source with published figures the check before a deploy reads one series and confirms that it has values.
  Status: change
  Source: issue #40, issue #41, issue #42, issue #43, issue #44, existing BI-211

#### Core: Trust in a number

##### Feature: Facts beside every figure

- TRU-01 Every figure shows its source, period and unit where it stands, and its definition and licence at most one step away.
  Status: built
  Source: R-10, R-22, R-18, existing BI-73, existing BI-77, existing BI-107
- TRU-02 A list, table or axis uses the publisher's number of decimals, the same for all values in it.
  Status: change
  Source: R-15, existing BI-51

##### Feature: Date of the data

- TRU-03 Every view, card, copy and download carries the date of its own series, not of the whole list: when the figure was last renewed, and when the next one is due if the publisher says so.
  Status: change
  Source: R-13, R-19, R-7, existing BI-73, existing BI-107
- TRU-04 A figure that the publisher changed after we first showed it is marked "revised", with the date of the change, wherever the published files state it. Without that statement nothing is claimed.
  Status: new
  Source: R-14, R-11, R-12, existing docs/analysis-design.md

##### Feature: Draft mark

- TRU-05 A draft carries the words "wersja robocza" or "draft" on every page, in collections, and in everything copied, downloaded or put on a slide.
  Status: change
  Source: existing BI-55, existing .spec-engine/backlog/tickets/zohelo-bi-draft-mark-exports.md

##### Feature: Nothing mixed in silence

- TRU-06 Values of different units are never on one scale, in one ranking, in one map or beside one reference line. What does not fit is left out and named.
  Status: change
  Source: existing BI-39, existing .spec-engine/backlog/tickets/zohelo-bi-mixed-units.md, issue #40
- TRU-07 Comparisons over time match periods by date. When a period is missing, the comparison is left empty and says which period is missing.
  Status: change
  Source: existing BI-93, existing .spec-engine/backlog/tickets/zohelo-bi-gaps-yardsticks.md

##### Feature: Numbers in the reader's language

- TRU-08 Numbers, periods and changes are written in the reader's language; changes of rates in percentage points, others in units and percent; no value as "brak danych" or "no data", never as zero.
  Status: built
  Source: R-15, existing BI-51
- TRU-09 Green and red stand only where the good direction is agreed, and always with a word.
  Status: built
  Source: R-20, R-58, existing BI-52

##### Feature: What is not published

- TRU-10 A card, tile or page whose figures are not published is not shown. It appears by itself once they are.
  Status: change
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, existing BI-87, existing BI-89
- TRU-11 A page with hidden cards has one line that says how many charts wait and opens the list of their names, in words and never as technical keys. A dashboard with no published figure is not in the menu.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, R-17, R-21
- TRU-12 An address that leads to something not published says so, names it and offers the nearest page that has figures.
  Status: change
  Source: R-21, R-45, existing BI-78, existing BI-69

#### Core: Charts

##### Feature: One library of charts

- CHA-01 There is one library of 48 chart types. Each has written advice when to use it, a drawing, a table of the same numbers and a sample.
  Status: built
  Source: R-23, existing BI-138, existing BI-139, existing BI-142, existing BI-143 to BI-190, existing docs/chart-catalogue.md

##### Feature: Readable everywhere

- CHA-02 A chart fits its place at every width from 360 pixels; its text is at least 11 pixels; its marks have a contrast of at least 3 to 1 and differ in lightness, not only in colour.
  Status: change
  Source: R-34, R-31, existing BI-136, existing BI-141
- CHA-03 Every value can be read by pointer, touch and keyboard. A chart has a short name and a longer text that says what it shows.
  Status: built
  Source: R-33, existing BI-137, existing BI-138

##### Feature: No wrong charts

- CHA-04 A chart that would say something false is not drawn: two scales, a line across regions, parts that do not add up, a sum of averages. The reader is told why and what to choose instead.
  Status: built
  Source: R-26, R-27, R-35, existing BI-103, existing docs/chart-catalogue.md
- CHA-05 A map of areas shows shares, rates or values per person. A total is shown as circles on the map or as a ranking. This holds in the explorer and is checked in dashboards.
  Status: change
  Source: R-28, R-29, existing docs/chart-catalogue.md, existing dashboards
- CHA-06 At most 8 lines are drawn in one chart. For more the reader gets small panels or a selection of the most important ones, and the chart says how many were left out.
  Status: change
  Source: R-30, existing BI-91, existing BI-102
- CHA-07 Uncertainty that the publisher or a forecast states is shown as a band, with its meaning in words.
  Status: built
  Source: R-36, R-16, existing BI-130

##### Feature: Maps

- CHA-08 The 16 voivodeships are shown on a map or as tiles; areas without a value stay empty.
  Status: built
  Source: existing BI-140
- CHA-09 Counties can be shown on a map where they are published, one voivodeship at a time or the whole country.
  Status: new
  Source: existing docs/design-brief-user-layer.md, proposal

##### Feature: One level down

- CHA-10 A click, touch or Enter on a mark offers to go one level down (year to quarter, Poland to voivodeships, total to its parts), when that level is published. One step back is always visible.
  Status: change
  Source: R-24, existing BI-112

#### Core: Frame and search

##### Feature: Frame of every page

- FRA-01 Every page has a menu, a header with the path, language and account, a footer with sources, and a title. The menu adapts to the width and remembers how the reader left it.
  Status: built
  Source: R-41, existing BI-40, existing BI-45, existing BI-46, existing BI-47, existing BI-56, existing BI-57
- FRA-02 On a phone the path does not wrap: it shows the step before.
  Status: change
  Source: R-40, existing BI-47
- FRA-03 An address that does not exist says so without blame and offers search and the main pages.
  Status: change
  Source: R-45, existing BI-40

##### Feature: One box

- FRA-04 One box searches indicators, dashboards and guide pages in both languages, without regard to accents, and shows results while the reader types.
  Status: built
  Source: R-38, R-37, existing BI-48, existing BI-72

##### Feature: Two languages

- FRA-05 Every page is in Polish and English, texts of indicators included. What a publisher gives only in one language is marked as such.
  Status: change
  Source: R-43, existing BI-44

##### Feature: Every view is an address

- FRA-06 Every page and view has an address that opens the same later and elsewhere. Addresses given out earlier go on working.
  Status: built
  Source: R-106, existing BI-42, existing BI-43, existing BI-86, existing BI-98, existing BI-116

##### Feature: Waiting and faults

- FRA-07 A page loads only what it needs. While it loads, the frame and grey shapes of the coming content are there, not an empty area.
  Status: change
  Source: R-8, existing BI-41
- FRA-08 When something breaks while drawing, only that card or page shows a plain message with "try again"; the rest of the portal goes on working, and the fault is counted without personal data.
  Status: new
  Source: R-77, R-79, existing apps/portal/src

#### Core: Look and accessibility

##### Feature: One look

- LOO-01 Colours, type, spacing and parts come from one shared list. A literal colour in the code is refused.
  Status: built
  Source: existing BI-141, existing BI-203, existing docs/design-template.md
- LOO-02 One thing keeps one colour on a page.
  Status: change
  Source: R-100, existing docs/dashboards.md

##### Feature: Usable by everybody

- LOO-03 Every kind of page is built for WCAG 2.2 level AA. A script checks before a merge, at widths 1440, 768 and 390, the part of it that a script can check.
  Status: built
  Source: R-51, R-46, existing BI-213, existing BI-214, existing BI-215
- LOO-04 Everything done by dragging can be done by click and keyboard.
  Status: built
  Source: R-52, R-48, R-110, existing BI-101
- LOO-05 Menu, headings and charts are tried by script with two screen readers when pages or charts change: NVDA and VoiceOver.
  Status: built
  Source: existing BI-216

##### Feature: Every usual browser

- LOO-06 The page checks run in Chromium, Firefox and WebKit, the engine of Safari.
  Status: new
  Source: R-49, R-50

#### Core: Access and security

##### Feature: Sign-in

- ACC-01 Every address of the portal, previews included, asks for sign-in and lets in only allowed accounts. A deploy fails when one does not.
  Status: built
  Source: R-59, existing BI-01, existing BI-06, existing BI-07, owner https://github.com/zohelo/zohelo-bi/blob/main/docs/decisions.md
- ACC-02 The account panel says only what is true today: who is signed in and how to leave. Switches for previews are not in production.
  Status: change
  Source: existing BI-49, existing .spec-engine/backlog/questions.md
- ACC-09 An account that is taken off the list of allowed accounts loses access with the deploy that takes it off: its open sessions end at once. No session lasts longer than 24 hours.
  Status: change
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing ops/ensure-platform.ts, proposal
- ACC-10 Sign-ins and refused attempts are recorded where the sign-in happens. Once a day a script counts them; more than 10 refused attempts in a day open an alert. The alert holds numbers, never an account or an address.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Reading only

- ACC-03 The portal has only keys that read, and only for the published files. Values from an address never become part of a command.
  Status: change
  Source: existing BI-08, existing BI-21, existing BI-22, issue #33

##### Feature: Rules for the browser

- ACC-04 The portal states from where scripts, styles, pictures and data may come and where forms may go. Everything else is refused by the browser. Pages may not be framed by others and are not indexed.
  Status: change
  Source: R-60, R-61, existing BI-09, existing BI-10
- ACC-05 Nothing secret is kept in the browser. What is kept there for the reader is listed in the guide, can be deleted there with one button, and holds no name or address.
  Status: change
  Source: R-62, R-67, R-68, existing BI-50, proposal
- ACC-11 Every connection to the portal is encrypted. An address asked without encryption leads to the encrypted one before anything is sent.
  Status: built
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing ops/ensure-platform.ts

##### Feature: Safe parts of others

- ACC-06 A pull request that brings a package with a known high or critical fault is refused. A new fault in a package already in use opens an alert within a day.
  Status: change
  Source: R-63, issue #33, existing BI-14, existing BI-16
- ACC-12 One list names every library, font, picture and map border of others that reaches the reader, with its version and licence. A script makes it, and the check refuses a part whose licence is unknown or not allowed. The guide links to it.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Security review

- ACC-07 Before anything is opened without sign-in, someone who did not build the portal reviews it against ASVS 5.0.0 level 1 and the OWASP Top 10 of 2025. All high findings are repaired and checked again.
  Status: new
  Source: R-64, R-65, R-66, issue #36, issue #79, issue #80
- ACC-08 Anyone who finds a weakness has a private way to report it and gets an answer within 7 days.
  Status: built
  Source: existing BI-15

#### Core: Checks and delivery

##### Feature: Checks before a merge

- DEL-01 Before a merge a script checks types, style, dashboards, build, pages, accessibility and that no sample data are in the build.
  Status: built
  Source: issue #24, existing BI-05, existing BI-205, existing BI-206, existing BI-207, existing BI-208, existing BI-209, existing BI-210, existing BI-212
- DEL-02 main can be changed only by a pull request with green checks, and its history cannot be rewritten.
  Status: new
  Source: R-78, issue #94, issue #70, existing BI-217
- DEL-03 Pictures of the main pages are compared with approved ones in one fixed environment; a difference is shown in the pull request.
  Status: change
  Source: R-75, existing BI-212
- DEL-04 The check refuses a build whose first page needs more than 300 KB of program, or that slows the first page beyond the limits in 3.4.
  Status: new
  Source: R-76, proposal

##### Feature: Deploy and undo

- DEL-05 A merge to main goes live by itself, one deploy at a time, with a release note.
  Status: built
  Source: existing BI-11, existing BI-12, existing BI-13
- DEL-06 After each deploy a script opens the main pages behind the sign-in and finds figures on them. When it fails, the version before is put back by script within 10 minutes and an alert is opened.
  Status: new
  Source: R-69, R-70, R-73, proposal
- DEL-09 Written steps exist for running and repairing the portal: deploy and undo by hand, figures that cannot be read, a sign-in that fails, a changed key, an account added or taken off. Each step says where to look, what to do and how to see that it worked. Every alert links to its step.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Watch over the running portal

- DEL-07 Every hour a script signs in and checks that the portal answers, that the list of indicators has entries, and that the newest figures are not older than 9 days. Two failures in a row open one alert, which closes by itself.
  Status: new
  Source: R-71, R-73, R-74, proposal

##### Feature: Tidy repository

- DEL-08 There are no dated reports, dead links, unused files or second copies of a rule. A script checks it.
  Status: change
  Source: existing .spec-engine/brownfield/mandatory-elements.md, existing BI-97, existing BI-204

#### Module: Home and hot topics

##### Feature: One home page

- HOM-01 The home page says in one line what the portal is for and starts with the box, which works before anything else has loaded.
  Status: built
  Source: R-83, R-84, existing BI-58
- HOM-02 There is one layout and one background, chosen by the owner from pictures. The other ones and their switch are removed.
  Status: change
  Source: R-87, existing BI-59, existing BI-60, existing BI-67, existing BI-49, existing docs/design-brief-user-layer.md

##### Feature: Hot topics

- HOM-03 Up to 6 topics of the chosen period stand with their figures and the reason why they are hot. Headlines are links to the publisher and nothing more.
  Status: built
  Source: R-80, existing BI-61, existing BI-62, existing BI-68, existing BI-69, existing BI-36
- HOM-04 Hot topics also put their figures first in key figures and recommendations; the reader can switch this off.
  Status: new
  Source: R-85, existing docs/design-brief-user-layer.md

##### Feature: New and coming figures

- HOM-05 The home page shows the newest figures, unusual moves, and the figures due in the next 7 days with the publisher and the date.
  Status: change
  Source: R-81, R-82, R-86, existing BI-65, existing BI-66, existing BI-67

##### Feature: For you

- HOM-06 A returning reader finds favourites, saved views and often visited pages; a new one gets an invitation to choose topics.
  Status: built
  Source: R-37, R-161, existing BI-63
- HOM-07 A featured view opens exactly the areas, period and chart its name promises. A script opens each one.
  Status: change
  Source: existing BI-64, existing .spec-engine/backlog/tickets/zohelo-bi-featured-link.md

#### Module: Catalogue and indicator page

##### Feature: Find an indicator

- CAT-01 The catalogue lists all indicators with search and filters by subject, area, frequency, source and coverage, all kept in the address.
  Status: built
  Source: issue #20, R-89, existing BI-70, existing BI-71, existing BI-72
- CAT-02 The first column is a name in plain words; the head of the list stays visible while scrolling, also on a phone.
  Status: change
  Source: R-90, R-94, existing BI-70

##### Feature: Everything about an indicator

- CAT-03 The page of an indicator shows its facts, its history, comparisons with other areas and related indicators.
  Status: built
  Source: existing BI-73, existing BI-74, existing BI-75, existing BI-79
- CAT-04 Method, licence and a citation to copy stand on the page of the indicator.
  Status: built
  Source: R-88, R-92, R-93, R-9, existing BI-77
- CAT-07 The page of an indicator shows the way of its figure: the publisher's source with its number in the register, when the figure was last renewed, the published file, and the dashboards and hot topics of the portal that use it.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Sources side by side

- CAT-05 When several publishers measure the same thing, their values stand side by side, at most five at once, each with its own unit, frequency and definition, and one sentence says why they differ.
  Status: change
  Source: R-91, existing BI-76, owner https://github.com/zohelo/zohelo-bi/blob/main/docs/decisions.md

##### Feature: Actions beside an indicator

- CAT-06 From every indicator the reader can open it in the explorer, compare, export and keep it.
  Status: built
  Source: existing BI-79, existing BI-53

#### Module: Dashboards

##### Feature: Written in readable files

- DAS-01 A dashboard is one readable file. A script refuses unknown indicators, unsuitable charts and rows that do not fit.
  Status: built
  Source: issue #22, existing BI-04, existing BI-81, existing BI-82, existing BI-83, existing BI-84, existing BI-90, existing BI-91
- DAS-02 The check compares each dashboard with the published list and counts, per dashboard, how many cards and tiles have figures. The counts are in the pull request and in one list for the maker.
  Status: change
  Source: existing BI-96, existing BI-83, existing .spec-engine/backlog/tickets/zohelo-bi-dashboard-coverage.md

##### Feature: A subject answers its question

- DAS-03 Each dashboard states its main question. Its first screen answers it in one sentence made from the figures, with the most important chart first and largest.
  Status: new
  Source: R-98, R-103, R-97, R-99, existing BI-80, existing BI-85, proposal
- DAS-04 The eight dashboards that were generated are made again by hand, each after research into the questions, official measures and thresholds of its subject, and only once at least half of its cards have published figures.
  Status: change
  Source: existing docs/domain-labour.md, existing docs/national-dashboard-research.md, existing BI-97, proposal

##### Feature: Filters

- DAS-05 Filters stand in the address, stay when the reader goes to the next page, and a card says which filter it does not follow.
  Status: built
  Source: R-96, existing BI-86, existing BI-88
- DAS-09 A click, touch or Enter on a mark of a card offers to show its area or period in all cards of the page. This is a filter like the others (DAS-05): it stands in the address, is named above the cards and goes with one press.
  Status: new
  Source: R-96, owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Judged by official thresholds

- DAS-06 A scorecard judges a figure only by a published rule and names the rule, its source and its date.
  Status: built
  Source: R-101, existing BI-92, existing docs/national-dashboard-research.md
- DAS-07 Unusual moves are found by a written rule, with at most five at a time.
  Status: built
  Source: existing BI-95

##### Feature: All subjects at a glance

- DAS-08 One page lists all dashboards that have figures, with their headline figure, its change and the date.
  Status: change
  Source: R-95, R-102, existing BI-94

#### Module: Explorer

##### Feature: Build a view

- EXP-01 The reader chooses figures and breakdowns and gets a sensible chart at once; 35 kinds of charts can be chosen, and one that does not fit says why.
  Status: built
  Source: issue #21, R-104, R-111, existing BI-99, existing BI-100, existing BI-101, existing BI-102, existing BI-114
- EXP-02 Period, areas, comparison with the year before and an index to a base year can be set. Notes say when units, frequencies or incomplete periods differ.
  Status: built
  Source: existing BI-104, existing BI-105, existing BI-106, existing BI-109, existing BI-110, existing BI-112
- EXP-03 Up to three other looks are suggested by rules, each with the question it answers.
  Status: built
  Source: existing BI-111
- EXP-04 Steps can be undone and redone; "clear" brings back the start.
  Status: built
  Source: R-105, existing BI-113, existing BI-98
- EXP-09 A view can be laid out as a table with fields in rows and columns, and the reader can exchange them.
  Status: built
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing apps/portal/src/tpl/explore/MatrixTable.tsx
- EXP-10 From two chosen figures the reader can have a new one calculated: the ratio, the difference, or the value per person. The result carries the words "calculated here" and how it was made, everywhere and in every export. Without a value, or with a divisor of zero, it stays empty. There are no free formulas.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Chart first

- EXP-05 At a window of 1440 by 900 pixels the whole chart is visible when the explorer opens a view, with at most three controls beside it: what, where, when. Everything else is one step away. The chart does not move while the reader chooses.
  Status: change
  Source: R-107, R-108, R-109, existing apps/portal/src/tpl/explore
- EXP-06 On a phone the chart comes first; the button that opens the choices says how many are active.
  Status: change
  Source: R-42, existing apps/portal/src/tpl/explore

##### Feature: Breakdowns that can be found

- EXP-07 Breakdowns stand in named groups, the most used first, with search. The reader sees only those that the chosen figures have.
  Status: change
  Source: R-107, existing docs/design-brief-user-layer.md, proposal

##### Feature: Forecast in a view

- EXP-08 A forecast can be added to a view of one series, by the same rules and with the same warnings as in Analyses. It is drawn differently from published figures.
  Status: new
  Source: R-123, existing docs/analysis-design.md

#### Module: Question box

##### Feature: A question becomes a view

- ASK-01 A question in Polish or English becomes a view, a page or a search by written rules. The portal says what it understood and offers up to three other readings. No figure is ever written by the box itself.
  Status: built
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, R-113, R-114, R-115, existing BI-117, existing docs/ai-view-builder.md
- ASK-02 When nothing is understood, the box says so and offers three questions that work and are near to what was asked.
  Status: change
  Source: R-39, R-116, R-118, existing BI-117

##### Feature: Rules that get better

- ASK-03 A list of at least 100 real questions with the right answer is kept in the repository. A change that answers fewer of them is refused.
  Status: new
  Source: R-112, R-117, existing docs/ai-view-builder.md, proposal

#### Module: Analyses

##### Feature: Question, answer, method

- ANA-01 Trend, season, forecast, two indicators together and regions growing closer: each gives one sentence, a chart, the facts, the cautions and the method.
  Status: built
  Source: R-124, R-125, R-127, R-134, existing BI-127, existing BI-128, existing BI-129, existing BI-130, existing BI-131, existing BI-132, existing BI-135
- ANA-02 When the figures do not allow an answer, the reader gets the reason and no number.
  Status: built
  Source: existing BI-133
- ANA-03 A series with a missing period inside it is not closed up: the analysis is refused and names the first missing period.
  Status: change
  Source: existing BI-134, existing .spec-engine/backlog/tickets/zohelo-bi-gaps-analysis.md
- ANA-04 The season is worked out by a method that a single unusual value does not upset.
  Status: change
  Source: R-129, R-128, existing BI-129

##### Feature: More questions

- ANA-05 In constant prices: a value in money is shown without the effect of prices, with the price index and the base year named.
  Status: new
  Source: R-131, existing docs/analysis-design.md
- ANA-06 What a change is made of: the parts that together make the change, only for figures whose parts add up.
  Status: new
  Source: R-122, existing docs/analysis-design.md
- ANA-07 Similar regions: the five voivodeships most like a chosen one, by indicators that are named and can be changed.
  Status: new
  Source: R-121, existing docs/analysis-design.md
- ANA-08 How unequal: the difference between regions in one figure from 0 to 1 with its history.
  Status: new
  Source: R-133, existing docs/analysis-design.md
- ANA-09 Before and after a date: what happened compared with what the earlier course would have given, with the warning that other events of the same time are not taken out.
  Status: new
  Source: R-132, R-126, existing docs/analysis-design.md
- ANA-10 Two scenarios: the course under two assumptions that the reader sets and that stand on the chart.
  Status: new
  Source: R-130, existing docs/analysis-design.md

##### Feature: Take an analysis along

- ANA-11 An analysis can be kept in a collection and put on a slide with its sentence and cautions. When the figures change, its sentence is worked out again.
  Status: new
  Source: existing docs/analysis-design.md, R-120

#### Module: Excel, PowerPoint and pictures

##### Feature: Into Excel

- OFF-01 Any table or chart can be copied and pasted into Excel, or downloaded as a workbook, with numbers as numbers in the Polish and the English setting.
  Status: built
  Source: R-138, R-142, existing BI-38, existing BI-54, existing BI-115
- OFF-02 Every workbook, picture and slide carries title, source, licence, date of the data and address. Text that could act as a formula is defused; the guide says that Excel may undo this when a text file is saved again.
  Status: change
  Source: R-141, R-143, existing BI-54, existing BI-115
- OFF-03 Before a download larger than 100,000 rows the reader sees its size; above 1,000,000 rows it is refused with the reason.
  Status: new
  Source: R-137, proposal

##### Feature: Into PowerPoint

- OFF-04 Line, column, bar, area, pie, scatter and combined charts arrive in PowerPoint as charts that can be edited; the others as sharp pictures, and the slide says which it is.
  Status: built
  Source: R-139, R-140, R-135, R-136, existing BI-125

##### Feature: A whole dashboard at once

- OFF-05 One action turns a dashboard, as filtered, into slides: one per chart, with a title slide and the sources.
  Status: new
  Source: R-135, existing docs/product-principles.md
- OFF-06 One action turns a dashboard into a workbook with one sheet per chart and a first sheet with contents and sources.
  Status: new
  Source: R-137, existing docs/product-principles.md

##### Feature: Proven in Office

- OFF-07 A script opens every kind of exported file with a second program and compares the numbers. Before the first official release a person opens five named files in Excel and PowerPoint for Windows and notes the result.
  Status: new
  Source: R-139, existing docs/product-principles.md, proposal

#### Module: Collections and saved views

##### Feature: Keep and arrange

- COL-01 A view can be saved and put into collections; a collection has a name, an order, titles and notes, also without dragging.
  Status: built
  Source: R-145, R-152, R-146, existing BI-118, existing BI-119, existing BI-121, existing BI-122, existing BI-126

##### Feature: Board and slides

- COL-02 A collection is shown as a board or as slides and downloaded as PowerPoint.
  Status: built
  Source: R-144, R-154, existing BI-123, existing BI-124

##### Feature: Nothing lost

- COL-03 When a list or collection is full, the reader is told and nothing is removed.
  Status: change
  Source: R-153, existing BI-118, existing BI-120, existing .spec-engine/backlog/tickets/zohelo-bi-collection-limits.md
- COL-04 The reader is told that collections live in this browser and may be deleted by it. The portal asks the browser to keep them.
  Status: new
  Source: R-148, R-149, R-150, R-151
- COL-05 All collections, saved views and favourites can be saved as one file and read back, on another device too. Reading back adds and never overwrites.
  Status: new
  Source: R-150, existing apps/portal/src/collections.ts, proposal

##### Feature: Send a collection

- COL-06 A collection can be sent as a link that carries it. Whoever may sign in opens it and can keep a copy; nothing is stored on a server.
  Status: new
  Source: R-147, proposal

##### Feature: Own dashboard

- COL-07 A collection can have shared filters for area and period, so that it works as the reader's own dashboard. A view that cannot follow a filter says so.
  Status: new
  Source: R-96, existing docs/product-principles.md

#### Module: Personal layer

##### Feature: Remembered in this browser

- PRS-01 Favourites, recent and often visited pages are kept in the browser, up to a stated number, and can be removed.
  Status: built
  Source: R-158, R-67, existing BI-50, existing BI-126

##### Feature: Changed since the last visit

- PRS-02 A returning reader sees which of their favourites have new figures since the last visit, with old and new value.
  Status: new
  Source: R-155, R-156, R-157, R-159, proposal
- PRS-04 A reader can set a limit for a favourite, above or below a value. When its newest figure has passed the limit, it is marked at the next visit with value, period and limit. The limit is kept in the browser; nothing is sent by mail.
  Status: new
  Source: R-159, owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: No accounts for now

- PRS-03 The portal keeps nothing about a reader on a server: no accounts, no plans, no messages by mail. Whoever wants the same on another device uses the file of COL-05.
  Status: built
  Source: R-160, R-67, existing BI-50, proposal

#### Module: Guide

##### Feature: Guide for readers

- GUI-01 The guide is in the menu for every reader, always at the same place. Its first part is for readers: reading charts, taking figures away, sources and methods, questions and answers, what is kept in the browser.
  Status: change
  Source: R-162, R-167, R-165, existing BI-45, existing BI-191, existing BI-202, existing BI-199, existing BI-200

##### Feature: Guide for the maker

- GUI-02 Pages on brand, colours, layout, components and testing stand apart, for whoever builds the portal, with live examples.
  Status: change
  Source: existing BI-192, existing BI-193, existing BI-194, existing BI-195, existing BI-196, existing BI-197, existing BI-198, existing BI-201

##### Feature: Help where it is needed

- GUI-03 Beside difficult controls stands a short hint that works by touch and keyboard and links to the guide. There is no tour.
  Status: new
  Source: R-163, R-164, R-168, existing docs/design-brief-user-layer.md

##### Feature: Tried by people

- GUI-04 Before the first official release five people who do not know the portal try three tasks: find a figure, compare two regions, make a slide. What stops two or more of them is repaired.
  Status: new
  Source: R-166, proposal

#### Module: Public reading, API and embedding

##### Feature: Closed until reviewed

- OPN-01 Nothing can be read without sign-in until the security review is done and the owner says yes. Until then no text promises open reading.
  Status: change
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, issue #25, issue #49, issue #23, R-172, existing BI-01

##### Feature: An address for other programs

- OPN-02 After a yes of the owner: series and indicators can be read as JSON and CSV without a key, with a written description, a version in the address, a limit per reader and the licence in every answer. A version that is replaced goes on working for 12 months.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, R-169, R-170, R-171, R-173, R-174, R-175, issue #23, issue #45, proposal

##### Feature: Charts on other sites

- OPN-03 After a yes of the owner: a chart can be put on another site with a piece of code that always shows source, date and the way back to the portal.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, R-176, R-177, issue #25, issue #49

#### Module: Example company dashboards

##### Feature: Kept out

- EXA-01 The portal holds no made-up company data and no place for them. Every figure a reader sees was published by someone.
  Status: built
  Source: R-180, issue #28, issue #55, issue #56, issue #57, existing BI-02, owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57

### 3.3 Usability requirements
- USE-01 A new reader finds a named figure within 1 minute and has it in Excel or on a slide within 2 minutes, in 4 of 5 trials.
  Status: new
  Source: R-166, proposal
- USE-02 The portal works in the newest versions of Chrome, Edge, Firefox and Safari, from a width of 360 pixels.
  Status: change
  Source: R-50, R-49, proposal
- USE-03 A message says what happened, what it means and what to do, in plain words. Technical names and codes never stand alone.
  Status: change
  Source: R-45, R-21, existing BI-33, existing BI-89
- USE-04 Texts are written for people outside statistics; a term that has to be used is explained where it stands.
  Status: change
  Source: R-165, existing docs/product-principles.md

### 3.4 Performance requirements
Measured by a script on the main pages with an ordinary laptop and a line of 50 Mbit/s, for three of four openings.
- SPD-01 The main content of a page appears within 2.5 seconds, a reaction to a click within 200 milliseconds, and the page moves by no more than 0.1 while loading.
  Status: new
  Source: R-53, R-54, R-55, R-56
- SPD-02 Changing a choice in the explorer or a filter on a dashboard draws the new chart within 1 second when its figures are already there, and within 3 seconds when they are not.
  Status: new
  Source: R-44, proposal
- SPD-03 A deck of 20 slides or a workbook of 20 sheets is ready within 15 seconds and shows how far it is.
  Status: new
  Source: R-44, proposal

### 3.5 Logical database requirements
The portal has no database. It reads: list of indicators, series, latest values, calendar, topics. In the reader's browser it keeps: language, state of the menu, favourites, visits,
saved views, collections, choice of topics, limits for favourites. The numbers of each are limited and stated (PRS-01, COL-03).

### 3.6 Design constraints
- The look is that of the approved template, `docs/design-template.md`.
- The form of the published files is decided outside this product; the portal follows it.
- Hosting stays at Cloudflare as long as it is free for this use.
- Dashboards are files the owner can read. The running portal uses no AI model.
- No second scale on a chart, no free model builder, no parameter panels, no insights that nobody asked for (`docs/analysis-design.md`).

### 3.7 Standards compliance

| Rule | What it asks here | Requirements |
| :--- | :--- | :--- |
| WCAG 2.2 AA | pages for everyone | LOO-03, LOO-04, CHA-02, CHA-03 |
| Terms of the publishers | source, licence and credit with every figure, also in files | TRU-01, OFF-02, CAT-04 |
| GDPR | nothing about a reader without need and notice | ACC-05, PRS-03 |
| Data on the Web Best Practices (W3C) | origin, version, reason for missing data | TRU-01, TRU-03, TRU-11 |
| OWASP ASVS 5.0.0 and Top 10 of 2025 | the list for the security review | ACC-07 |
| IBCS 2.0 | notation of the business charts, as in `docs/chart-catalogue-research.md`; no certificate is claimed (R-32) | CHA-01 |
| ISO/IEC 25010 | used as a list to check that nothing is forgotten; no conformance is claimed (R-57) | 3.3 to 3.8 |

### 3.8 Software system attributes

#### Compatibility
- COM-01 Exported files open without a repair message in Excel and PowerPoint of Microsoft 365 for Windows and in LibreOffice.
  Status: change
  Source: R-139, existing BI-124, existing BI-38, proposal

#### Reliability
- REL-01 The portal answers in at least 99.5 percent of the hourly checks of a month.
  Status: new
  Source: R-74, proposal
- REL-02 A broken card, a missing file or a full browser storage never takes down a whole page.
  Status: change
  Source: R-77, existing BI-126, existing BI-34

#### Security
- SEC-01 No request without a valid, allowed account gets any figure. A script proves it for every address before a merge and once a day in production.
  Status: change
  Source: R-59, existing BI-01, proposal

#### Maintainability
- MNT-01 A new indicator, source or dashboard needs no change of program. No program file is longer than 500 lines; lists of samples and texts are not counted. Longer ones are divided before they are changed.
  Status: change
  Source: existing BI-04, existing BI-31, proposal

#### Flexibility
- FLX-01 Only one part of the program knows where the published files lie and what their form is.
  Status: built
  Source: existing BI-30, existing BI-26

#### Safety
Not applicable: nobody and nothing depends on the portal at the moment of use. Wrong figures are handled in Trust in a number.

### 3.9 Operation, maintenance and retirement
- RUN-01 Parts of others are renewed once a week by a proposal that the checks confirm.
  Status: built
  Source: existing BI-14
- RUN-02 When an indicator is withdrawn, its address says so, with the reason if one is published; saved views and collections that hold it keep their place and say the same.
  Status: change
  Source: R-17, existing BI-123, existing BI-78, proposal
- RUN-03 If the portal ends, readers can save their collections as a file until the last day, and every export goes on working without the portal.
  Status: new
  Source: R-150, proposal

## 4. Verification

| Requirements | How they are proven |
| :--- | :--- |
| built | the record in `brownfield/` names the evidence; the checks of a pull request keep them true |
| Published data | a script serves stored files, good, broken, late and missing, and reads what the page shows |
| Trust in a number, Charts, Analyses | exact values: a stored series goes in, the shown number, text or refusal comes out |
| Pages of all modules | a script opens them in a browser: normal, empty, waiting, fault, phone; comparison with approved pictures; accessibility check |
| Excel, PowerPoint and pictures | a script opens the file with a second program and compares every number; five files are opened by a person |
| Access | a script asks every address without sign-in |
| Speed | the measurements of 3.4 in the check and once a week in production |
| Usability | the trial with five people (GUI-04) |

Small tests of single functions are not asked for (owner, 26 Dec 2026); those that exist stay.

## 5. Supporting information

### Weak points of this specification
- About one requirement in five rests partly or only on a proposal of the architect, above all the numbers: 5 MB, 300 KB, 10 minutes, 9 days, 2 minutes for a task.
  They are to be corrected after the first measurements.
- Two of three dashboard cards have no published figure. Hiding them makes the portal honest and also shorter; more figures have to come from outside this product.
- What a reader keeps lies in their browser. A file and a link help, but a reader who does nothing can still lose it.
- Whether the first screen of a dashboard answers its question, and whether a text is plain, is judged by people, not by a script.
- "built" means that the behaviour record shows it. It was not tested again for this text, and the live portal was not opened, because it asks for sign-in.

### Decided by the architect, with the reason

| Question | Decision | Reason |
| :--- | :--- | :--- |
| List of measures through the query service | removed, with its key (DAT-02) | no page uses it, and it depends on a table that is about to move |
| Figures while the source is down | the last ones with their date (DAT-05) | an old figure with its date helps more than an error |
| A gap in a series | the analysis is refused (ANA-03) | filling it would invent a figure |
| Accounts | none for now; a file carries collections (PRS-03, COL-05) | accounts mean personal data and cost, and there are few readers yet |
| "What influences X" | not in the product | the series are short, and such results look surer than they are (R-119) |
| Preview switches in production | removed (ACC-02, HOM-02) | readers never need them |
| Dark look | not asked for | nobody asked, and light serves most readers better (R-47) |
| Statistics of visits | none for now | there are few readers, and nothing would be decided by them; a way without personal data exists (R-72) |
| Result of the security review | one undated text in `docs/`, published after the repairs | one place per fact, and no open weakness in public |
| Own calculations | three fixed ones: ratio, difference, per person (EXP-10) | they answer most questions of a business reader; free formulas need a language to learn and make figures nobody can check |
| Limits a reader sets | a mark at the next visit (PRS-04), no mail | mail needs an address on a server, see accounts |
| Record of sign-ins | stays at the sign-in service; only daily numbers leave it (ACC-10) | the record holds accounts, and the repository is public |
| Remaining generated dashboards | made by hand only once half of their figures exist (DAS-04) | more charts than figures was the main fault of November |

### Not checked
- How long the sign-in service keeps its record depends on its plan: 24 hours on the free one (its documentation, read 28 December 2026). The plan in use was not looked up; a count once a day fits both.
- Whether that record also holds attempts of addresses that are not on the list and therefore get no code. The issue for ACC-10 starts with this.
- The clauses of the ISO standards were not read; only their section names are used.
- Today's speeds were not measured; the numbers in 3.4 are targets.
- Whether Polish law asks for consent to keep favourites in the browser; to be settled before the portal is opened.
- How many indicators are published today; the last count is of 23 December.
