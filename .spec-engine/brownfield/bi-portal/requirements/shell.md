# Application shell, routing, search and shared parts

## BI-40 Ten page kinds and not found `observed`
- Given a path
- When it is opened
- Then it shows overview (/), dashboards (/d), domain (/d/<domain>[/<page>]), explorer (/explore), catalogue (/catalogue), analyses (/analizy), collections (/kolekcje[/<id>]), indicator (/kpi/<key>), topic (/temat/<key>) or guide (/przewodnik[/<section>]); any other path shows "page not found" with a way home

Evidence: tpl/routes.ts, tpl/TplApp.tsx, pages/NotFound.tsx.

## BI-41 Pages load on demand `observed`
- Given the first visit
- When a page is opened
- Then only the shell and that page are loaded, with a busy placeholder meanwhile

Evidence: tpl/TplApp.tsx.

## BI-42 In-app navigation keeps browser behaviour `observed`
- Given an internal link
- When it is clicked plainly
- Then the page changes without reload and scrolls to the top; modified clicks and Back work as in the browser

Evidence: router.tsx.

## BI-43 Old addresses still work `observed`
- Given a bookmark of the old portal (old dashboard ids, ?metric=, /embed, old catalogue filters, old voivodeship keys)
- When it is opened
- Then it is rewritten to the new address before the first render, keeping lang

Evidence: tpl/legacy.ts, main.tsx.

## BI-44 Polish and English `observed`
- Given a reader
- When the portal opens
- Then the language is ?lang=, else the stored choice, else pl for a Polish browser and en otherwise; a header menu changes and stores it and sets the page language; blocked storage is tolerated

Evidence: lang.ts, i18n.ts, shell/HeaderTools.tsx.

## BI-45 Side menu `observed`
- Given the catalogue
- When the menu is shown
- Then it lists home, explorer, analyses, dashboards (summary, then domains and their pages), catalogue, and for the admin preview the guide; the current page is marked; branches open only along the current path

Evidence: shell/AppShell.tsx.

## BI-46 Menu adapts to width `observed`
- Given a screen
- When it is under 1280 px or the reader collapses it / under 768 px
- Then the menu is an icon rail / a drawer that closes on Escape, outside click or navigation; collapse is remembered

Evidence: shell/AppShell.tsx.

## BI-47 Header and footer `observed`
- Given any page
- When it is shown
- Then a skip link, breadcrumb, data date and version, language and account are in the header; the footer names the sources of the published indicators and links to methodology; each page sets the document title

Evidence: shell/AppShell.tsx, shell/HeaderTools.tsx, tpl/context.tsx.

## BI-48 One box to ask or search `observed`
- Given text typed in the search box (or Ctrl K)
- When results are listed
- Then the first option builds an explorer view from the words, then up to 9 matches among dashboards (max 4), indicators and guide pages, every word matching without regard to accents; arrows, Enter, Escape and click work

Evidence: shell/SideSearch.tsx, shell/search.ts.

## BI-49 Account panel previews `observed`
- Given the account button
- When it is opened
- Then it says accounts are coming and offers the role preview (user or admin) and home design variants, stored in the browser; ?wariant= sets variants from a link

Evidence: shell/HeaderTools.tsx, tpl/variants.ts, tpl/usePersonal.ts.

## BI-50 Favourites and visits stay in the browser `observed`
- Given a reader
- When they star an item or open an indicator or dashboard page
- Then up to 50 favourites and 100 visited items are kept in this browser; open components update; blocked storage lasts one page view

Evidence: tpl/personal.ts, ui/FavButton.tsx, usePersonal.ts.

## BI-51 Numbers, periods and changes `observed`
- Given a value, period or change
- When it is shown
- Then it uses the reader's locale, unit-dependent decimals, "brak danych" for none and "…" while loading; rates change in percentage points, levels in units and per cent against the previous month, quarter or year; screen readers get words

Evidence: tpl/format.ts, tpl/chartData.ts.

## BI-52 Colour only where direction is agreed `observed`
- Given a change of an indicator
- When it is coloured
- Then only an indicator with a published or listed favourable direction is green or red, always with the word; all others are neutral

Evidence: tpl/polarity.ts, ui/KpiCard.tsx.

## BI-53 Chart card `observed`
- Given a chart card
- When it is shown
- Then it has a title, subtitle, chart with a hidden table of the same numbers, legend, source, loading/empty/not-applicable/error states (retry where offered), copy as image or as a table and an information panel

Evidence: ui/blocks.tsx, ui/TableView.tsx, ui/KpiInfo.tsx, explore/ui.tsx.

## BI-54 Copy and picture export `observed`
- Given a chart
- When it is copied or saved
- Then a PNG or SVG with title, legend and source, or a table Excel reads as numbers (decimal comma in Polish), goes to the clipboard, falling back to text or a download when the browser refuses

Evidence: ui/copy.ts.

## BI-55 Draft mark on every surface `inferred`
- Given a draft KPI
- When any page, chart, collection or export shows it
- Then it carries the "wersja robocza" mark. Met on indicator, catalogue, explorer, dashboards, home, topic and analysis pages; not met in collections and in exported files

Evidence: data/types.ts, ui/blocks.tsx DraftBadge, pages/Collection.tsx.

## BI-56 Sticky head with section navigation `observed`
- Given a long page with two or more sections
- When the reader scrolls or picks a section
- Then the head stays, the current section is marked, focus moves to the section heading and the address gets its anchor; reduced motion scrolls without animation

Evidence: ui/SectionNav.tsx.

## BI-57 Menus and popovers `observed`
- Given a menu or panel
- When it is open
- Then Escape and outside click close it, focus returns to its button and arrows move between items

Evidence: ui/blocks.tsx, shell/HeaderTools.tsx, explore/{PopButton,Popover,Listbox}.tsx.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/src/tpl/TplApp.tsx` | BI-40, BI-41, BI-34 |
| `apps/portal/src/tpl/routes.ts` | BI-40 |
| `apps/portal/src/tpl/pages/NotFound.tsx` | BI-40 |
| `apps/portal/src/router.tsx` | BI-42 |
| `apps/portal/src/main.tsx` | BI-43 |
| `apps/portal/src/tpl/legacy.ts` | BI-43 |
| `apps/portal/src/lang.ts` | BI-44 |
| `apps/portal/src/i18n.ts` | BI-44 |
| `apps/portal/src/tpl/context.tsx` | BI-47 |
| `apps/portal/src/tpl/shell/AppShell.tsx` | BI-45, BI-46, BI-47, BI-18 |
| `apps/portal/src/tpl/shell/HeaderTools.tsx` | BI-44, BI-47, BI-49 |
| `apps/portal/src/tpl/shell/SideSearch.tsx` | BI-48 |
| `apps/portal/src/tpl/shell/search.ts` | BI-48 |
| `apps/portal/src/tpl/variants.ts, apps/portal/src/tpl/usePersonal.ts` | BI-49 |
| `apps/portal/src/tpl/personal.ts` | BI-50 |
| `apps/portal/src/tpl/format.ts, apps/portal/src/tpl/chartData.ts` | BI-51 |
| `apps/portal/src/tpl/polarity.ts` | BI-52 |
| `apps/portal/src/tpl/ui/{blocks,TableView,KpiInfo}.tsx` | BI-53, BI-55, BI-57 |
| `apps/portal/src/tpl/ui/{KpiCard,FavButton}.tsx` | BI-52, BI-50 |
| `apps/portal/src/tpl/ui/copy.ts` | BI-54 |
| `apps/portal/src/tpl/ui/SectionNav.tsx` | BI-56 |
| `apps/portal/src/tpl/ui/icons.tsx, apps/portal/src/tpl/*.css, apps/portal/src/tpl/shell/variants.css` | BI-203 |
