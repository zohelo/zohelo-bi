# Guide pages and design template

## BI-191 Guide index and order `observed`
- Given /przewodnik
- When it opens
- Then the 11 sections are listed in four groups with previous and next links; an unknown section says so; a #anchor is scrolled to

Evidence: guide/{Guide,IndexPage}.tsx, sections.ts.

## BI-192 Guide page Brand `observed`
- Given /przewodnik/marka
- When it opens
- Then the brand rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/BrandPage.tsx.

## BI-193 Guide page Colours and type `observed`
- Given /przewodnik/kolory-i-typografia
- When it opens
- Then the colours and type rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/ColorTypePage.tsx.

## BI-194 Guide page Page layout `observed`
- Given /przewodnik/uklad
- When it opens
- Then the page layout rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/LayoutPage.tsx.

## BI-195 Guide page Side menu `observed`
- Given /przewodnik/menu
- When it opens
- Then the side menu rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/MenuPage.tsx.

## BI-196 Guide page Dashboard rules `observed`
- Given /przewodnik/pulpit
- When it opens
- Then the dashboard rules rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/DashboardPage.tsx.

## BI-197 Guide page Chart library `observed`
- Given /przewodnik/wykresy
- When it opens
- Then the chart library rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/ChartsPage.tsx.

## BI-198 Guide page Components `observed`
- Given /przewodnik/komponenty
- When it opens
- Then the components rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/ComponentsPage.tsx.

## BI-199 Guide page Content and numbers `observed`
- Given /przewodnik/tresci
- When it opens
- Then the content and numbers rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/ContentPage.tsx.

## BI-200 Guide page Accessibility `observed`
- Given /przewodnik/dostepnosc
- When it opens
- Then the accessibility rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/AccessibilityPage.tsx.

## BI-201 Guide page Building and testing `observed`
- Given /przewodnik/tworzenie-i-testy
- When it opens
- Then the building and testing rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/BuildingPage.tsx.

## BI-202 Guide page Methodology and sources `observed`
- Given /przewodnik/metodologia
- When it opens
- Then the methodology and sources rules are shown in both languages next to live examples built from the portal's own parts

Evidence: guide/MethodologyPage.tsx.

## BI-203 One visual system `observed`
- Given any component
- When it is styled
- Then it uses the template's tokens and component classes; changes start in the design system and are copied with their mockup approval

Evidence: packages/design-template/{tokens.json,tokens.css,zt.css,README.md}, docs/design-template.md.

## BI-204 Design mockups are served as static pages `observed`
- Given apps/portal/public/mockups
- When the UI and screen-reader checks run
- Then the mockup pages are checked with the built portal; they are static design references, not product data

Evidence: apps/portal/public/mockups, tests/ui/pages.json.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/src/tpl/guide/{Guide,IndexPage}.tsx, apps/portal/src/tpl/guide/sections.ts` | BI-191 |
| `apps/portal/src/tpl/guide/{parts,live}.tsx, apps/portal/src/tpl/guide/{util,tokens,chartKinds}.ts, apps/portal/src/tpl/guide/*.css` | BI-191 |
| `apps/portal/src/tpl/guide/BrandPage.tsx` | BI-192 |
| `apps/portal/src/tpl/guide/ColorTypePage.tsx` | BI-193 |
| `apps/portal/src/tpl/guide/LayoutPage.tsx` | BI-194 |
| `apps/portal/src/tpl/guide/MenuPage.tsx` | BI-195 |
| `apps/portal/src/tpl/guide/DashboardPage.tsx` | BI-196 |
| `apps/portal/src/tpl/guide/ChartsPage.tsx` | BI-197 |
| `apps/portal/src/tpl/guide/ComponentsPage.tsx` | BI-198 |
| `apps/portal/src/tpl/guide/ContentPage.tsx` | BI-199 |
| `apps/portal/src/tpl/guide/AccessibilityPage.tsx` | BI-200 |
| `apps/portal/src/tpl/guide/BuildingPage.tsx` | BI-201 |
| `apps/portal/src/tpl/guide/MethodologyPage.tsx` | BI-202 |
| `packages/design-template/*` | BI-203 |
| `apps/portal/public/mockups/*` | BI-204 |
| `docs/*` | none: design and method documents, cited where a rule applies |
