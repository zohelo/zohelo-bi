# Saved views, collections and PowerPoint

Everything here is kept in the reader's browser only.

## BI-118 Saved views `observed`
- Given a ready explorer view
- When "save to For you" is chosen
- Then its title and view-mode link are stored; the same link replaces the old one; at most 50 are kept (the oldest is dropped); views can be removed

Evidence: savedViews.ts, explore/pops.tsx, pages/ForYou.tsx.

## BI-119 Pin to a collection `observed`
- Given a ready view
- When it is added to a collection or a new one
- Then the link is appended once; a collection holds at most 30 views and there are at most 20 collections

Evidence: collections.ts, pages/Explore.tsx.

## BI-120 Nothing is dropped silently `inferred`
- Given a full collection or the maximum number of collections
- When another is added
- Then the reader is told and nothing is lost. Not met today: the 21st collection removes the oldest, and a full collection reports "already in collection"

Evidence: collections.ts, pages/Explore.tsx.

## BI-121 Collections list `observed`
- Given /kolekcje
- When it opens
- Then collections show name, count and change date, can be created and removed after confirmation; an empty list explains how; an unknown id says so

Evidence: pages/Collection.tsx.

## BI-122 Arrange and annotate `observed`
- Given one collection
- When the reader edits
- Then name, order, per-view title (140) and comment (600) are saved as typed; saved views can be added; views can be removed

Evidence: pages/Collection.tsx, collections.ts.

## BI-123 Board or slides `observed`
- Given a collection
- When board or slides is chosen (?widok=slajdy)
- Then all views or one at a time are shown, arrows and page keys turn slides except while typing; a view that can no longer be drawn says so

Evidence: pages/Collection.tsx.

## BI-124 Download as PowerPoint `observed`
- Given a collection with drawn views
- When download is pressed
- Then one deck is built, one slide per view with title, subtitle, finding, comment, source and a link in the notes; views without data are skipped and counted

Evidence: pages/Collection.tsx, ui/pptx.ts, explore/exportView.ts.

## BI-125 Editable charts where Office can `observed`
- Given a single-panel chart
- When it becomes a slide
- Then line, column, bar, area, pie, scatter and combo go as native charts with data; all others as a vector picture with a note

Evidence: ui/pptx.ts.

## BI-126 Broken storage is tolerated `observed`
- Given missing, blocked or malformed storage
- When lists are read or written
- Then the portal keeps working and shows the entries that are valid

Evidence: collections.ts, savedViews.ts.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/src/savedViews.ts` | BI-118, BI-126 |
| `apps/portal/src/collections.ts` | BI-119, BI-120, BI-122, BI-126 |
| `apps/portal/src/tpl/pages/Collection.tsx` | BI-121, BI-122, BI-123, BI-124 |
| `apps/portal/src/tpl/pages/collection.css` | BI-203 |
| `apps/portal/src/tpl/ui/pptx.ts` | BI-124, BI-125 |
| `apps/portal/src/tpl/explore/exportView.ts` | BI-124 |
