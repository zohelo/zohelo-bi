## Goal
Mark draft indicators in collections and in every exported file.

## Requirements
- BI-55
- BI-02

## Files to change
- apps/portal/src/tpl/pages/Collection.tsx
- apps/portal/src/tpl/explore/useExploreData.ts
- apps/portal/src/tpl/pages/Explore.tsx
- apps/portal/src/tpl/dashboard/DashCard.tsx
- apps/portal/src/tpl/ui/draft.test.tsx

## New files
- none

## Scenarios
- S-BI-55-1 | Given a collection view of a draft indicator | When the board or a slide is shown | Then it carries "wersja robocza" / "draft"
- S-BI-55-2 | Given a view of a draft indicator | When CSV, XLSX, copy, PNG, SVG or PowerPoint is produced | Then the source line or metadata says it is a draft
- S-BI-55-3 | Given a view of published indicators only | When it is exported | Then no draft text appears

## Severity
annoyance

## Blocked by
- none

## Context
The portal shows the draft mark on screen pages, but not in collections, and exported files carry no mark, so a number under review can reach a presentation unmarked. UI change: the badge is the existing component.

## Steps
1. Add DraftBadge to the collection card.
2. Append the draft text in sourceLineOf, in the explorer CSV metadata and in the dashboard card source text.
3. Extend draft.test.tsx.

## Verify
- `bun run check && bun run lint && bun run test && bun run format:check && bun ops/check-dashboards.ts` exits 0
- `cd apps/portal && VITE_DATA_MODE=dummy npx vite build`, then `bun run test:ui` from the root passes

## Out of scope
- Hiding draft indicators
- The indicator status itself (owned by zohelo-data)
