# Home page, For you and hot topics

## BI-58 Home starts with asking `observed`
- Given the home page, even before the catalogue arrives
- When it opens
- Then a title, the ask box, four example questions and a link to the explorer are usable; once loaded it states counts of indicators, topics, sources and the data date

Evidence: pages/Home.tsx, ai/examples.ts.

## BI-59 Home background variants `observed`
- Given the chosen variant
- When the hero is drawn
- Then A a gradient, B three headline series, or C a voivodeship map of one indicator changing daily; B and C caption what they show and the art is hidden from screen readers

Evidence: home/HeroBackground.tsx.

## BI-60 Story of the day layout `observed`
- Given layout "story"
- When the home page opens
- Then one of four stories by day of year shows a chart, a title and two sentences computed from the data, with a link to the explorer

Evidence: home/StoryCard.tsx.

## BI-61 Hot topics section `observed`
- Given published topics
- When the home page opens
- Then up to 6 topics of the chosen period (day, week, month, quarter, year; ?okres=) show rank, trend, why it is hot, the main indicator and up to 3 headlines as outbound links with outlet and time; with no topics file the section is absent

Evidence: home/Trending.tsx, topics/topics.ts.

## BI-62 Why a topic is hot `observed`
- Given a topic's signals and next release
- When the reason line is written
- Then the two strongest signals of 1 or more are named, plus a release due within 7 days; otherwise "steadily in the news"

Evidence: topics/topics.ts.

## BI-63 For you `observed`
- Given a reader
- When the section is shown
- Then a first visit gets an invitation to pick topics plus featured and popular rows; later, favourites, saved views, collections and frequent pages, recommendations by topic, featured and popular; unpublished popular indicators are left out

Evidence: pages/ForYou.tsx.

## BI-64 Featured views open what they name `inferred`
- Given a featured card naming areas
- When it is opened
- Then the explorer shows those areas. Not met today for voivodeship keys (the level is detected by key length 4, so PL-14 is read as country level and dropped; EU27 is read as a voivodeship)

Evidence: pages/ForYou.tsx.

## BI-65 Key figures `observed`
- Given the reader's topics or none
- When the figures are shown
- Then up to 8 indicators (two per chosen topic, else a national set) show value, change and a five-year sparkline; unpublished ones are left out

Evidence: pages/Home.tsx.

## BI-66 What is new in the data `observed`
- Given the catalogue
- When the block is shown
- Then the 6 most recently updated indicators and counts by frequency and sources are listed

Evidence: pages/Home.tsx.

## BI-67 Briefing layout `observed`
- Given layout "brief"
- When the home page opens
- Then the five national headline figures, how many official criteria are met per scorecard, unusual moves and dates, four task doors, topics, and For you (moved up for a returning reader)

Evidence: home/Brief.tsx.

## BI-68 Topic page `observed`
- Given /temat/<key> listed in some period
- When it opens
- Then it shows rank and reason, rank and heat per period, the main indicator's ten-year chart, next release, cards of linked indicators and all headlines once each, newest first

Evidence: pages/Topic.tsx, topics/topics.ts.

## BI-69 Topic without data or unknown `observed`
- Given a topic with no linked indicator, an unknown key, or topics not switched on
- When the page opens
- Then it says so plainly and offers the catalogue or home; headlines still show when the topic exists

Evidence: pages/Topic.tsx.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `apps/portal/src/tpl/pages/Home.tsx` | BI-58, BI-65, BI-66 |
| `apps/portal/src/tpl/home/HeroBackground.tsx` | BI-59 |
| `apps/portal/src/tpl/home/StoryCard.tsx` | BI-60 |
| `apps/portal/src/tpl/home/Trending.tsx` | BI-61 |
| `apps/portal/src/tpl/home/Brief.tsx` | BI-67 |
| `apps/portal/src/tpl/pages/ForYou.tsx` | BI-63, BI-64 |
| `apps/portal/src/tpl/pages/Topic.tsx` | BI-68, BI-69 |
| `apps/portal/src/tpl/topics/topics.ts` | BI-61, BI-62, BI-68 |
| `apps/portal/src/tpl/ai/examples.ts` | BI-58 |
