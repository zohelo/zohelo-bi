# Research: zohelo-bi

Step 3 of the design order, 26 Dec 2026, for all 19 parts of the [initial specification](initial-spec.md): comparable products, proven practices, standards and layouts.
Every finding quotes words from the linked page. The text under "What it means here" is our reading and names the findings and features it rests on; it is a proposal for the
specification, not a fact. A script opened every page and found the words. Pages of FRED, think-cell and GUS (dbw, STRATEG) could not be opened from here, and the glossary of
Eurostat was offline until 4 January. The ISO/IEC 25010 list comes from a secondary page (arc42), and ISO 24896 is known only from the announcement of the IBCS association; neither text was opened.

Earlier research in the repository is named where a conclusion rests on it: `docs/chart-catalogue-research.md` (19 sources on chart types), `docs/national-dashboard-research.md` (how the EU judges a
country) and `docs/domain-labour.md`.

A second AI session challenged a first version with 47 notes. The conclusions below are corrected after them: the statements it doubted about the product were read again in the code.


## Published data

- R-1 | Published data | product | "filtered: Get only the data needed to display the visible chart." | https://docs.owid.io/projects/etl/api/chart-api/ | 2026-12-26
- R-2 | Published data | product | "Eurostat datasets are updated twice a day, at 11:00 and at 23:00 CET, if newer data is available" | https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction | 2026-12-26
- R-3 | Published data | product | "Please note that the limit is 750 000 cells selected." | https://ec.europa.eu/eurostat/web/user-guides/data-browser/data-selection-display/customise-data-selection | 2026-12-26
- R-4 | Published data | practice | "be made against the network in a way that doesn't delay the use of the cached" | https://web.dev/articles/stale-while-revalidate | 2026-12-26
- R-5 | Published data | practice | "Basin SQL estimates the memory required before running the query and rejects it with a 400 error if too much data would be scanned." | https://developers.cloudflare.com/r2-sql/reference/limitations-best-practices/ | 2026-12-26
- R-6 | Published data | standard | "communicate any changes in your API to your developers when evolution happens" | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-7 | Published data | standard | "Make data available in an up-to-date manner, and make the update frequency explicit." | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-8 | Published data | layout | "A skeleton screen is a design pattern used to indicate that a page is loading while providing users with a wireframe-like visual that mimics the layout of the page." | https://www.nngroup.com/articles/skeleton-screens/ | 2026-12-26

What it means here. Confirmed: publishers refresh at known hours (R-2), set a limit on a selection and say so (R-3), and send only what the chart needs (R-1). Ours differs in two ways. The portal allows 96 series queries in one view (BI-108); that counts queries, not size. And a card loads the whole file of an indicator and filters it in the browser (apps/portal/src/data/live.ts): simple and quick to repeat, slow for large files. Whether that is right depends on file size, which the design has to measure. All figures come as ready files. One address still asks the query service, which can refuse a query that scans too much (R-5), for a list of measures, but no page of the portal calls it; only a check does. So feature 1.7 lost its first reason and is judged again with counties and communes (1.6). Gap: when an answer is older than an hour the reader waits for the new one; showing the last one while the new one loads is a known pattern (R-4), feature 1.8. If the list of indicators fails, the whole portal shows one message (BI-34); proposal: keep the last good list and say its date. The published files change shape outside this product, and changes should be announced (R-6), so our copies of the form need a check that fails loudly (1.2). While a page loads the reader sees an empty area; only cards have a skeleton, the pattern exists for pages too (R-8). How often a figure is renewed should be said (R-7).

## Trust in a number

- R-9 | Trust in a number | product | "This is the citation of the original data obtained from the source, prior to any processing or adaptation by Our World in Data." | https://ourworldindata.org/grapher/life-expectancy | 2026-12-26
- R-10 | Trust in a number | product | "Detailed information on the source of each data point can be found on this page." | https://ourworldindata.org/grapher/life-expectancy | 2026-12-26
- R-11 | Trust in a number | product | "consists of vintages, or snapshots, of time series of several variables" | https://data.ecb.europa.eu/data/datasets/rtd/data-information | 2026-12-26
- R-12 | Trust in a number | product | "there is no versioning or documentation of past versions of the data." | https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction | 2026-12-26
- R-13 | Trust in a number | product | "Last updated July 15, 2024 Next expected update January 2027" | https://ourworldindata.org/grapher/population | 2026-12-26
- R-14 | Trust in a number | practice | "Policies on revising published economic statistics, including national accounts, retail sales, public sector finance and productivity" | https://www.ons.gov.uk/methodology/methodologytopicsandstatisticalconcepts/revisions/revisionspoliciesforeconomicstatistics | 2026-12-26
- R-15 | Trust in a number | practice | "Always use the same number of decimal places when listing a sequence of numbers or percentages." | https://service-manual.ons.gov.uk/content/numbers/writing-numbers | 2026-12-26
- R-16 | Trust in a number | practice | "If uncertainty is so high that no meaningful trends or comparisons can be made, do not show the data in a chart." | https://service-manual.ons.gov.uk/data-visualisation/guidance/showing-uncertainty-in-charts | 2026-12-26
- R-17 | Trust in a number | standard | "For data that is not available, provide an explanation about how the data can be accessed and who can access it." | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-18 | Trust in a number | standard | "Best Practice 5: Provide data provenance information" | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-19 | Trust in a number | standard | "Assign and indicate a version number or date for each dataset." | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-20 | Trust in a number | standard | "Color is not the only way of distinguishing information." | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html | 2026-12-26
- R-21 | Trust in a number | layout | "You may also explain why the space is empty and include the benefit of taking this step." | https://carbondesignsystem.com/patterns/empty-states-pattern/ | 2026-12-26
- R-22 | Trust in a number | layout | "Data source: identifies where data comes from, potentially including links and explanations about how data were collected and analyzed" | https://dashboarddesignpatterns.github.io/patterns.html | 2026-12-26

What it means here. Confirmed: our facts, licence and citation match what a careful publisher shows (R-9, R-10, R-22, R-18). The next date per indicator stands on its page (BI-73). Partly there: the date of the data. Copies and views carry one date, that of the whole list, not of the series. Statistics are revised by rule (R-14); some publishers show the last and the next update per series (R-13), one bank keeps the old snapshots (R-11), and Eurostat says openly that it keeps none (R-12). A version or date per data set is recommended (R-19). Proposal for 2.7: the date belongs to the series, stands on dashboard cards too, and a revised figure is marked where the published files say so. Old snapshots depend on those files and are not proposed. Second gap: where nothing is published the reader should learn why and what comes (R-17, R-21); today the card says "brak danych" with the technical name of the indicator (BI-89). This informs 2.8. Rules to add: the same decimals in one list (R-15), and nothing shown that is too uncertain to read (R-16). Never by colour alone (R-20) holds already.

## Charts

- R-23 | Charts | product | "Most of our graphics allow you to view the same dataset in multiple ways: as a chart, a color-coded map, and a spreadsheet-like table." | https://ourworldindata.org/redesigning-our-interactive-data-visualizations | 2026-12-26
- R-24 | Charts | product | "Drill mode lets you explore a visual at different levels of detail." | https://learn.microsoft.com/en-us/power-bi/consumer/end-user-drill | 2026-12-26
- R-25 | Charts | product | "Record what happened and when, like a product launch, and see those events marked on your charts." | https://www.metabase.com/docs/latest/exploration-and-organization/events-and-timelines | 2026-12-26
- R-26 | Charts | practice | "A general audience is indeed likely to misread dual-axis charts, for all the reasons explained here" | https://www.datawrapper.de/blog/dualaxis | 2026-12-26
- R-27 | Charts | practice | "If we want to keep both data series in one chart, we can create an indexed chart." | https://www.datawrapper.de/blog/dualaxis | 2026-12-26
- R-28 | Charts | practice | "It would not be useful to map the absolute number of unemployed people in each county, since we can’t compare that data without knowing the counties’ population." | https://www.datawrapper.de/blog/choroplethmaps | 2026-12-26
- R-29 | Charts | practice | "If you want to map absolute data, consider a symbol map instead." | https://www.datawrapper.de/blog/choroplethmaps | 2026-12-26
- R-30 | Charts | practice | "To avoid overcrowding your line chart with too many lines, consider alternative chart types listed in the Alternatives section." | https://service-manual.ons.gov.uk/data-visualisation/chart-types/line-chart | 2026-12-26
- R-31 | Charts | practice | "You can use any colors you like as long as they vary by lightness." | https://www.datawrapper.de/blog/colorblindness-part2 | 2026-12-26
- R-32 | Charts | standard | "IBCS Standards Version 2.0 is fully aligned with the new international standard ISO 24896 'Notation for business reporting'." | https://www.ibcs.com/standards/ | 2026-12-26
- R-33 | Charts | standard | "In these cases, a two-part text alternative is required." | https://www.w3.org/WAI/tutorials/images/complex/ | 2026-12-26
- R-34 | Charts | standard | "The visual presentation of the following have a contrast ratio of at least 3:1 against adjacent color(s):" | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html | 2026-12-26
- R-35 | Charts | layout | "In contrast, we are quite adept at estimating how lengths compare, and we can also accurately estimate position in a 2D space." | https://www.nngroup.com/articles/dashboards-preattentive/ | 2026-12-26
- R-36 | Charts | layout | "To show uncertainty we use a shaded band around a central estimate." | https://service-manual.ons.gov.uk/data-visualisation/guidance/showing-uncertainty-in-charts | 2026-12-26

What it means here. Confirmed: chart, map and table of the same data (R-23, BI-138), no second axis for a general audience, with an index instead (R-26, R-27, BI-105), a shaded band for uncertainty (R-36), length and position before area and angle (R-35). The notation of IBCS 2.0 and its link to ISO 24896 (R-32) are already in `docs/chart-catalogue-research.md`. Gaps: going one level down by a click on a mark (R-24, 3.6); the bar for going down exists in the explorer (BI-112). Marking events on a chart (R-25) is not asked for by the input. A map of absolute numbers says little and should be a map with circles (R-28, R-29). Our own catalogue states this rule, yet a dashboard maps a total today (timber harvest). So the rule belongs in the check of dashboards and in the explorer. Lines on one chart are limited to 8 with a written reason; other types help above that (R-30). Checks to keep: contrast 3:1 of marks (R-34), colours that differ in lightness (R-31), a short and a long text for each chart (R-33).

## Frame and search

- R-37 | Frame and search | product | "Your landing page with recent items, favorites, and recommendations." | https://learn.microsoft.com/en-us/power-bi/consumer/end-user-home | 2026-12-26
- R-38 | Frame and search | product | "Actively searches a database and lists the top results in results panel or on the current page." | https://carbondesignsystem.com/patterns/search-pattern/ | 2026-12-26
- R-39 | Frame and search | practice | "No Results pages must clearly state that no results have been found to match the user’s search terms." | https://www.nngroup.com/articles/search-no-results-serp/ | 2026-12-26
- R-40 | Frame and search | practice | "On mobile, avoid using breadcrumbs that are too tiny or wrap." | https://www.nngroup.com/articles/breadcrumbs/ | 2026-12-26
- R-41 | Frame and search | practice | "Persistent headers can be useful to users if they are unobtrusive, high-contrast, minimally animated, and fit user needs." | https://www.nngroup.com/articles/sticky-headers/ | 2026-12-26
- R-42 | Frame and search | practice | "At a minimum, the indicator should include the number of filters applied and have the option to clear filters without re-opening the filter container." | https://carbondesignsystem.com/patterns/filtering/ | 2026-12-26
- R-43 | Frame and search | standard | "The human language of each passage or phrase in the content can be programmatically determined" | https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html | 2026-12-26
- R-44 | Frame and search | standard | "1.0 second is about the limit for the user's flow of thought to stay uninterrupted" | https://www.nngroup.com/articles/response-times-3-important-limits/ | 2026-12-26
- R-45 | Frame and search | layout | "The content should be clear and concise, not blame the user." | https://design-system.service.gov.uk/patterns/page-not-found-pages/ | 2026-12-26

What it means here. Confirmed: recent and favourite items on the entry page (R-37), top results under the box (R-38), language of the page and its parts (R-43). The box always offers "build a view" as its first line, so it never ends in nothing; open is what the reader gets when the question behind that line is not understood (R-39), see Question box. The explorer folds its fields on a phone; the folded button should say how many filters are active (R-42). Rules to keep: small sticky head (R-41), no wrapping breadcrumb on a phone (R-40), a friendly not-found page (R-45). One second is the limit for an answer that does not break the thought (R-44); this gives a number for speed in the specification.

## Look and accessibility

- R-46 | Look and accessibility | product | "You can create reports that are easy to navigate and understand for keyboard or screen reader users." | https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-overview | 2026-12-26
- R-47 | Look and accessibility | practice | "In people with normal vision (or corrected-to-normal vision), visual performance tends to be better with light mode" | https://www.nngroup.com/articles/dark-mode/ | 2026-12-26
- R-48 | Look and accessibility | practice | "making it accessible for people that use assistive technologies is both completely possible and necessary" | https://www.nngroup.com/articles/drag-drop/ | 2026-12-26
- R-49 | Look and accessibility | practice | "Playwright can run tests on Chromium, WebKit and Firefox browsers as well as branded browsers such as Google Chrome and Microsoft Edge." | https://playwright.dev/docs/browsers | 2026-12-26
- R-50 | Look and accessibility | practice | "This means building it to work on every browser or device that your users access it on." | https://www.gov.uk/service-manual/technology/designing-for-different-browsers-and-devices | 2026-12-26
- R-51 | Look and accessibility | standard | "The size of the target for pointer inputs is at least 24 by 24 CSS pixels, except when:" | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | 2026-12-26
- R-52 | Look and accessibility | standard | "All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging" | https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html | 2026-12-26
- R-53 | Look and accessibility | standard | "To provide a good user experience, LCP should occur within 2.5 seconds of when the page first starts loading." | https://web.dev/articles/vitals | 2026-12-26
- R-54 | Look and accessibility | standard | "pages should have a INP of 200 milliseconds or less" | https://web.dev/articles/vitals | 2026-12-26
- R-55 | Look and accessibility | standard | "sites should strive to have a CLS score of 0.1 or less" | https://web.dev/articles/cls | 2026-12-26
- R-56 | Look and accessibility | standard | "a good threshold to measure is the 75th percentile of page loads, segmented across mobile and desktop devices" | https://web.dev/articles/cls | 2026-12-26
- R-57 | Look and accessibility | standard | "It defines a product quality model which is composed of nine characteristics" | https://quality.arc42.org/standards/iso-25010 | 2026-12-26
- R-58 | Look and accessibility | layout | "Shape indicators use a shape, color, and descriptive label to convey the status" | https://carbondesignsystem.com/patterns/status-indicator-pattern/ | 2026-12-26

What it means here. Confirmed: WCAG 2.2 AA with 24 px targets (R-51), dragging always with another way (R-52, R-48), status by shape and word as well as colour (R-58); a big tool describes the same for its reports (R-46). Gap: pages are checked in Chromium only, and with VoiceOver in WebKit; Firefox and Safari pages are not checked although the tool can do it (R-49) and public services are built for every browser their users have (R-50). Dark look: light works better for most people with normal vision (R-47), our own guide forbids it until designed, and the input does not ask for it: no requirement. Numbers for quality: main content within 2.5 s (R-53), reaction within 200 ms (R-54), movement of the page 0.1 or less (R-55), each for three of four openings (R-56). The nine quality characteristics (R-57) serve as the checklist of the specification.

## Access and security

- R-59 | Access and security | product | "Since Access is deny by default, users who do not match a Block policy will still be denied access unless they explicitly match an Allow policy." | https://developers.cloudflare.com/cloudflare-one/access-controls/policies/ | 2026-12-26
- R-60 | Access and security | practice | "By restricting where HTML forms on your website can submit their data, injecting phishing forms won't work either." | https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html | 2026-12-26
- R-61 | Access and security | practice | "it has been obsoleted in favor of the frame-ancestors directive from the CSP Level 2 specification" | https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html | 2026-12-26
- R-62 | Access and security | practice | "it's recommended not to store sensitive information in local storage" | https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html | 2026-12-26
- R-63 | Access and security | practice | "Dependabot alerts help you find and fix vulnerable dependencies before they become security risks." | https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts | 2026-12-26
- R-64 | Access and security | standard | "A framework of security requirements for designing, developing and testing modern web applications and web services." | https://owasp.org/www-project-application-security-verification-standard/ | 2026-12-26
- R-65 | Access and security | standard | "Get the latest stable version of the ASVS (5.0.0) from the Downloads page." | https://owasp.org/www-project-application-security-verification-standard/ | 2026-12-26
- R-66 | Access and security | standard | "The most current released version is the OWASP Top 10 2025." | https://owasp.org/www-project-top-ten/ | 2026-12-26
- R-67 | Access and security | standard | "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed (‘data minimisation’)" | https://gdpr-info.eu/art-5-gdpr/ | 2026-12-26
- R-68 | Access and security | layout | "You must get the user’s consent before you set any cookies that are not strictly necessary." | https://design-system.service.gov.uk/patterns/cookies-page/ | 2026-12-26

What it means here. Confirmed: closed unless allowed (R-59), framing denied by the current header (R-61), no secrets in the browser's storage (R-62). Gaps: the content policy only denies framing; it does not limit where scripts and forms may go (R-60). GitHub can report known faults in packages (R-63), but no check of ours stops a merge (feature 6.5, ticket of 23 Dec). For the security review (6.4) the list exists: ASVS 5.0.0 (R-64, R-65) and the Top 10 of 2025 (R-66). Personal data: store as little as needed (R-67). What is kept in the reader's browser needs consent unless it is strictly necessary (R-68); whether favourites and recent views count as necessary, and what Polish law says, was not settled here and must be before the portal opens to others.

## Checks and delivery

- R-69 | Checks and delivery | product | "Rollbacks allow you to instantly revert your project to a previous production deployment." | https://developers.cloudflare.com/pages/configuration/rollbacks/ | 2026-12-26
- R-70 | Checks and delivery | product | "Deployments older than 30 days are deleted, except your 100 most recent and your current production deployment" | https://developers.cloudflare.com/pages/configuration/rollbacks/ | 2026-12-26
- R-71 | Checks and delivery | product | "Standalone Health Checks monitors an IP address or hostname for origin servers or applications and notifies you in near real-time if there happens to be a problem." | https://developers.cloudflare.com/health-checks/ | 2026-12-26
- R-72 | Checks and delivery | product | "Cloudflare Web Analytics does not collect or use your visitors’ personal data." | https://developers.cloudflare.com/web-analytics/about/ | 2026-12-26
- R-73 | Checks and delivery | product | "You can provide automated systems with service tokens to authenticate against your Cloudflare One policies." | https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/ | 2026-12-26
- R-74 | Checks and delivery | practice | "Dashboards should answer basic questions about your service, and normally include some form of the four golden signals" | https://sre.google/sre-book/monitoring-distributed-systems/ | 2026-12-26
- R-75 | Checks and delivery | practice | "For consistent screenshots, run tests in the same environment where the baseline screenshots were generated." | https://playwright.dev/docs/test-snapshots | 2026-12-26
- R-76 | Checks and delivery | practice | "Incorporate performance budgets into your build process" | https://web.dev/articles/performance-budgets-101 | 2026-12-26
- R-77 | Checks and delivery | practice | "Use the same page for all unexpected problems." | https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/ | 2026-12-26
- R-78 | Checks and delivery | standard | "Rulesets are available in public repositories with GitHub Free" | https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets | 2026-12-26
- R-79 | Checks and delivery | layout | "<h1 class="govuk-heading-l">Sorry, there is a problem with the service</h1>" | https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/ | 2026-12-26

What it means here. Known and lacking here: the host offers going back to an earlier version at once (R-69), among the last 30 days or 100 versions (R-70), but no document of ours says how, and it was never tried. The build is tried before the deploy on a local server; after the deploy only the sign-in is looked at. The rules of the assembly line ask for more: open the main pages after every merge, and undo when they fail. Watching from outside: the host's service watches origin servers and is now part of another product (R-71), so it hardly fits a site without one; a scheduled check in the repository with a sign-in token for programs (R-73) is the simple way, not yet tried. What to watch: errors, delay, traffic (R-74), and for us also "no figures arrive". Counting visits without personal data is possible (R-72); worth it only when there are readers. Rules for main are free for public repositories (R-78), and ours is public, so 7.2 is a setting. Add a size and speed limit to the build (R-76). Screenshots compared with a reference need one fixed environment (R-75). One plain page for every unexpected fault (R-79, R-77); today our code has none for a fault while drawing (no error boundary found).

## Home and hot topics

- R-80 | Home and hot topics | product | "Explore the nonpartisan data behind some of today's hottest topics." | https://usafacts.org/ | 2026-12-26
- R-81 | Home and hot topics | product | "Find the scheduled releases in the dedicated Euro indicators release calendar." | https://ec.europa.eu/eurostat/web/main/news/euro-indicators | 2026-12-26
- R-82 | Home and hot topics | product | "Actual values are based on official sources, not third party data providers." | https://tradingeconomics.com/poland/calendar | 2026-12-26
- R-83 | Home and hot topics | practice | "failing to communicate a site’s purpose at a glance causes potential customers to abandon the site" | https://www.nngroup.com/articles/homepage-design-principles/ | 2026-12-26
- R-84 | Home and hot topics | practice | "homepages should showcase samples of the site's offerings" | https://www.nngroup.com/articles/homepage-design-principles/ | 2026-12-26
- R-85 | Home and hot topics | practice | "retains some user control over the experience" | https://www.nngroup.com/articles/personalization/ | 2026-12-26
- R-86 | Home and hot topics | standard | "are issued simultaneously with data releases according to a set calendar, planned a year in advance" | https://ec.europa.eu/eurostat/web/main/news/euro-indicators | 2026-12-26
- R-87 | Home and hot topics | layout | "A well-designed homepage should guide users towards their goals with clarity and precision" | https://www.nngroup.com/articles/homepage-design-principles/ | 2026-12-26

What it means here. Confirmed: a public-data site opens with today's topics (R-80), and a home page works by showing real examples (R-84) and saying at once what it is for (R-83). Our three layouts all begin with the question box; the research does not decide between them. Calendars of coming figures are standard with publishers (R-81, R-86) and with a commercial site that also marks the source (R-82). We have one already, in the layout "brief" and on the page of all dashboards; the default layout and the third one lack it. Choosing the layout therefore also decides this. Hot topics may also order the recommendations (8.5), if the reader can switch it off (R-85). The general advice on layout found (R-87) decides nothing.

## Catalogue and indicator page

- R-88 | Catalogue and indicator page | product | "To cite this page overall, including any descriptions, FAQs or explanations of the data" | https://ourworldindata.org/grapher/life-expectancy | 2026-12-26
- R-89 | Catalogue and indicator page | practice | "appropriate, predictable, free of jargon, and prioritized" | https://www.nngroup.com/articles/filter-categories-values/ | 2026-12-26
- R-90 | Catalogue and indicator page | practice | "The (default) first column should be a human-readable record identifier" | https://www.nngroup.com/articles/data-tables/ | 2026-12-26
- R-91 | Catalogue and indicator page | practice | "If you can’t keep a static table down to at most 5 comparable options, reconsider if it should be a static comparison table at all." | https://www.nngroup.com/articles/comparison-tables/ | 2026-12-26
- R-92 | Catalogue and indicator page | standard | "Best Practice 4: Provide data license information" | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-93 | Catalogue and indicator page | standard | "Best Practice 35: Cite the Original Publication" | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-94 | Catalogue and indicator page | layout | "For any table that fills more than a single vertical screen, sticky column headers help users know what they are looking at." | https://www.nngroup.com/articles/mobile-tables/ | 2026-12-26

What it means here. Confirmed: citation (R-88, R-93) and licence (R-92), both built. Rules to add: filters in plain words, ordered by use (R-89); the first column is a name for people, never a key (R-90); at most five things side by side (R-91), which fits the comparison of sources; the head of a long list stays visible (R-94), also on a phone.

## Dashboards

- R-95 | Dashboards | product | "Dashboards group a set of questions into tabs on a single page." | https://www.metabase.com/docs/latest/dashboards/introduction | 2026-12-26
- R-96 | Dashboards | product | "You’ll need to connect these dashboard-level filters to individual cards." | https://www.metabase.com/docs/latest/dashboards/filters | 2026-12-26
- R-97 | Dashboards | practice | "In general, it's a good idea to limit the number of views you include in your dashboard to two or three." | https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm | 2026-12-26
- R-98 | Dashboards | practice | "be sure to place your most important view so that it occupies or spans the upper-left corner of your dashboard" | https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm | 2026-12-26
- R-99 | Dashboards | practice | "Because dashboards are meant to show important information at a glance, having all the tiles on one screen is best." | https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips | 2026-12-26
- R-100 | Dashboards | practice | "Always use consistent colors for each data set within a dashboard." | https://carbondesignsystem.com/data-visualization/dashboards/ | 2026-12-26
- R-101 | Dashboards | standard | "caution should be exercised when making comparisons between indicators and over time" | https://www.ons.gov.uk/visualisations/dvc2448/main_dashboard/index.html | 2026-12-26
- R-102 | Dashboards | layout | "Overflow designs allow a dashboard to exceed the available screen boundaries, so that additional content is rendered off-screen and is revealed as the user scrolls." | https://dashboarddesignpatterns.github.io/patterns.html | 2026-12-26
- R-103 | Dashboards | layout | "The most important data should have the highest contrast and occupy the largest area." | https://carbondesignsystem.com/data-visualization/dashboards/ | 2026-12-26

What it means here. Confirmed: filters are connected to each card on purpose (R-96), and with us the card says which filter it does not follow (BI-88); scrolling pages are an accepted pattern (R-102). Comparisons need care (R-101); the thresholds of our scorecards rest on `docs/national-dashboard-research.md`, not on this research. Tool makers advise two or three views (R-97) or one screen (R-99). Our 13 dashboards hold 458 cards on 74 pages, about six on a page and at most 18, with sections and a first screen already built. So the open question is narrow: does the first screen answer the main question of the subject, with the most important card top left (R-98), largest and strongest (R-103)? Proposal: write that question into each dashboard and check it in review. Tabs (R-95) are what our pages already do. One colour per thing across the page (R-100) is a rule to check. Feature 10.8 needs the count of cards with data in every check.

## Explorer

- R-104 | Explorer | product | "Our data explorers gather many indicators together to provide comprehensive overviews of their topics." | https://ourworldindata.org/explorers | 2026-12-26
- R-105 | Explorer | product | "Resetting the view sets all settings back to default, including the visualisation mode." | https://ec.europa.eu/eurostat/en/web/user-guides/data-browser/data-selection-display/display-options | 2026-12-26
- R-106 | Explorer | product | "You can thus save this view to easily display your data in the same way at a later point in time." | https://ec.europa.eu/eurostat/en/web/user-guides/data-browser/data-selection-display/save | 2026-12-26
- R-107 | Explorer | practice | "Initially, show users only a few of the most important options." | https://www.nngroup.com/articles/progressive-disclosure/ | 2026-12-26
- R-108 | Explorer | practice | "Significant changes in a web page can remain unnoticed when they lack strong cues, due to the limitations of human attention." | https://www.nngroup.com/articles/change-blindness-definition/ | 2026-12-26
- R-109 | Explorer | practice | "Results pages that refresh too soon or shift the page position disrupt the filtering process." | https://www.nngroup.com/articles/applying-filters/ | 2026-12-26
- R-110 | Explorer | standard | "For any action that involves dragging, provide a simple pointer alternative." | https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html | 2026-12-26
- R-111 | Explorer | layout | "consider both the type of data you have and the specific relationships or trends you want to highlight" | https://service-manual.ons.gov.uk/data-visualisation/chart-types/choosing-a-chart-type | 2026-12-26

What it means here. Confirmed: many indicators of a subject in one tool (R-104), a saved view that shows the same later (R-106), reset (R-105), dragging never the only way (R-110). On a phone the chart already comes first. On a wide screen the wells stand above it and the list of fields beside it. Good practice starts with a few important options and offers the rest on request (R-107), helps to choose by the question (R-111), and does not move the page while the reader is choosing (R-109); a change far from the finger is easily missed (R-108). So 11.5 is about the wide screen: chart in view at once, two or three controls beside it, the rest folded. For 11.6 our own rule applies: breakdowns in groups, most used first; the research found nothing stronger.

## Question box

- R-112 | Question box | product | "Q&A experiences are going away in February 2027." | https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro | 2026-12-26
- R-113 | Question box | product | "Without preparation, Copilot can misinterpret the data and return generic or inaccurate results." | https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction | 2026-12-26
- R-114 | Question box | product | "Like with all generative AI, you’ll always need to double-check results." | https://www.metabase.com/docs/latest/ai/metabot | 2026-12-26
- R-115 | Question box | practice | "today’s LLMs encourage users to take outputs at face value" | https://www.nngroup.com/articles/ai-chatbots-discourage-error-checking/ | 2026-12-26
- R-116 | Question box | practice | "must be contextually relevant, personalized, and specific to the task" | https://www.nngroup.com/articles/prompt-suggestions/ | 2026-12-26
- R-117 | Question box | standard | "enforce tool permissions and parameter validation and apply least privilege" | https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html | 2026-12-26
- R-118 | Question box | layout | "When people first begin using an AI system, they’re often faced with the “blank page” problem" | https://www.nngroup.com/articles/prompt-suggestions/ | 2026-12-26

What it means here. Power BI ends its question feature in February 2027 (R-112) in favour of an AI model, and two makers of such models warn that answers must be checked (R-113, R-114); people do not check (R-115). Our box says what it understood and only opens views the portal itself can draw, which avoids invented figures. If a model is added later, it may only choose among existing views and its choice is validated by our own rules (R-117). When nothing is understood, the reader needs examples that fit them (R-116, R-118). Recommendation: improve the rules and examples; a model is a question for the owner, and costs money per use.

## Analyses

- R-119 | Analyses | product | "Sometimes an influencer can have a significant effect but represent little of the data." | https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-influencers | 2026-12-26
- R-120 | Analyses | product | "X-rays are a way to get automatic insights and explorations of your data." | https://www.metabase.com/docs/latest/exploration-and-organization/x-rays | 2026-12-26
- R-121 | Analyses | product | "an ordered list of the most similar areas to a given area" | https://www.ons.gov.uk/peoplepopulationandcommunity/wellbeing/methodologies/clusteringsimilarlocalauthoritiesandstatisticalnearestneighboursintheukmethodology | 2026-12-26
- R-122 | Analyses | product | "Auditing major changes that contribute to a total value." | https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-waterfall-charts | 2026-12-26
- R-123 | Analyses | practice | "point forecasts can be of almost no value without the accompanying prediction intervals" | https://otexts.com/fpp3/prediction-intervals.html | 2026-12-26
- R-124 | Analyses | practice | "It is important to evaluate forecast accuracy using genuine forecasts." | https://otexts.com/fpp3/tscv.html | 2026-12-26
- R-125 | Analyses | practice | "A variable x may be useful for forecasting a variable y, but that does not mean x is causing y." | https://otexts.com/fpp3/causality.html | 2026-12-26
- R-126 | Analyses | practice | "We describe a variable that is not included in our forecasting model as a confounder when it influences both the response variable and at least one predictor variable." | https://otexts.com/fpp3/causality.html | 2026-12-26
- R-127 | Analyses | practice | "We will use four simple forecasting methods as benchmarks throughout this book." | https://otexts.com/fpp3/simple-methods.html | 2026-12-26
- R-128 | Analyses | practice | "STL is a versatile and robust method for decomposing time series." | https://otexts.com/fpp3/stl.html | 2026-12-26
- R-129 | Analyses | practice | "The classical method is not robust to these kinds of unusual values." | https://otexts.com/fpp3/stl.html | 2026-12-26
- R-130 | Analyses | practice | "it is usual for “best”, “middle” and “worst” case scenarios to be presented" | https://otexts.com/fpp3/scenarios.html | 2026-12-26
- R-131 | Analyses | practice | "How to remove the price effect from a data series or change nominal data to real values." | https://www.dallasfed.org/research/basics/nominal | 2026-12-26
- R-132 | Analyses | practice | "tracking a long-term period before and after a point of intervention to assess the intervention's effects" | https://en.wikipedia.org/wiki/Interrupted_time_series | 2026-12-26
- R-133 | Analyses | standard | "It measures inequality on a scale from 0 to 1, where higher values indicate higher inequality." | https://ourworldindata.org/what-is-the-gini-coefficient | 2026-12-26
- R-134 | Analyses | layout | "Use legends or annotations to clearly explain what is being shown." | https://service-manual.ons.gov.uk/data-visualisation/guidance/showing-uncertainty-in-charts | 2026-12-26

What it means here. Confirmed: an interval with every forecast (R-123), proof on past data against a simple method (R-124, R-127), and the sentence that a link is not a cause (R-125). A fault: a series with a missing month is closed up before season, forecast and relation are worked out, so later months move to a wrong place; our own rule BI-134 says otherwise. To repair before anything new. For the seven ideas: constant prices is textbook (R-131) and safest; what a change is made of has a known chart (R-122), but only parts that add up may be shown so; before and after a date follows a known method (R-132), while other events in the same months can explain the change (compare R-126), so it needs a clear warning; similar regions are offered by a statistical office as an ordered list (R-121), which must say by which figures they are alike; how unequal uses one well-known number (R-133); scenarios are usually best, middle, worst (R-130) and rest on assumptions the reader must see. What influences X: a big tool warns about influences that stand for few data (R-119), and our series are short: not proposed. Automatic insights without a question (R-120) stay rejected. Our season analysis uses the classical method, which a textbook calls not robust (R-129); a method that bears outliers exists (R-128). Every result explains its marks on the chart (R-134).

## Excel, PowerPoint and pictures

- R-135 | Excel, PowerPoint and pictures | product | "Each page in the Power BI report is exported as a single high-resolution image in PowerPoint." | https://learn.microsoft.com/en-us/power-bi/consumer/end-user-powerpoint | 2026-12-26
- R-136 | Excel, PowerPoint and pictures | product | "After you use your preferred method to load the data, the report or visual will be live" | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-power-bi-powerpoint-add-in-install | 2026-12-26
- R-137 | Excel, PowerPoint and pictures | product | "The maximum number of rows that the applications can export to an .xlsx file is 150,000." | https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data | 2026-12-26
- R-138 | Excel, PowerPoint and pictures | product | "exporting the unformatted results would include additional decimal digits (if any) found in the raw results" | https://www.metabase.com/docs/latest/questions/exporting-results | 2026-12-26
- R-139 | Excel, PowerPoint and pictures | practice | "Charts of almost any type can be added to Slides, including combo and 3D charts." | https://gitbrent.github.io/PptxGenJS/docs/api-charts/ | 2026-12-26
- R-140 | Excel, PowerPoint and pictures | practice | "You can't edit a chart that was inserted as a picture, but you can adjust it." | https://support.microsoft.com/en-us/office/copy-an-excel-chart-to-another-office-program-0b4d40a5-3544-4dcd-b28f-ba82a9b9f1e1 | 2026-12-26
- R-141 | Excel, PowerPoint and pictures | practice | "Prepend each cell field with a single quote" | https://owasp.org/www-community/attacks/CSV_Injection | 2026-12-26
- R-142 | Excel, PowerPoint and pictures | standard | "Best Practice 13: Use locale-neutral data representations" | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-143 | Excel, PowerPoint and pictures | layout | "captioned: the full chart with title, subtitle and footer" | https://docs.owid.io/projects/etl/api/chart-api/ | 2026-12-26

What it means here. One big tool's plain export puts each page into PowerPoint as one picture (R-135); its live link needs an add-in and an account (R-136). A pasted picture cannot be edited (R-140), our charts of common types can (BI-125, R-139). Confirmed: raw decimals beside formatted ones (R-138), full title and source on the picture (R-143). Protection against harmful formulas (R-141) is built, but the page that recommends it says such protection can be lost when a file is saved and opened again, so it is a help and not a guarantee. A limit stated before the export is good practice (R-137); none was found with us. Gap: a whole dashboard at once (14.4), and proof in real Office (14.5), which no script here can give: one person has to open five files once. Neutral number form (R-142) belongs to a future API; the Polish decimal comma stays for Excel.

## Collections and saved views

- R-144 | Collections and saved views | product | "a story is a sequence of visualizations that work together to convey information" | https://help.tableau.com/current/pro/desktop/en-us/stories.htm | 2026-12-26
- R-145 | Collections and saved views | product | "You can also create a collection of personal bookmarks and arrange them in the order you want." | https://learn.microsoft.com/en-us/power-bi/consumer/end-user-bookmarks | 2026-12-26
- R-146 | Collections and saved views | product | "a single item, like a question or dashboard, can only be in one collection" | https://www.metabase.com/docs/latest/exploration-and-organization/collections | 2026-12-26
- R-147 | Collections and saved views | product | "When you share a link to a Grapher chart on social media or messaging apps, we will show a preview thumbnail that shows the exact chart configuration." | https://ourworldindata.org/redesigning-our-interactive-data-visualizations | 2026-12-26
- R-148 | Collections and saved views | practice | "Best-effort data persists as long as the origin is below its quota, the device has enough storage space" | https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria | 2026-12-26
- R-149 | Collections and saved views | practice | "Eviction means automatic website data deletion that is not initiated by the user or website." | https://webkit.org/blog/14403/updates-to-storage-policy/ | 2026-12-26
- R-150 | Collections and saved views | practice | "deleting all of a website’s script-writable storage after seven days of Safari use without user interaction on the site" | https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/ | 2026-12-26
- R-151 | Collections and saved views | practice | "navigator.storage.persist()" | https://web.dev/articles/persistent-storage | 2026-12-26
- R-152 | Collections and saved views | practice | "using menus to move a file to a different folder can be less error-prone than drag-and-drop" | https://www.nngroup.com/articles/drag-drop/ | 2026-12-26
- R-153 | Collections and saved views | standard | "a QuotaExceededError exception will be thrown" | https://webkit.org/blog/14403/updates-to-storage-policy/ | 2026-12-26
- R-154 | Collections and saved views | layout | "This feature works like a slideshow, where you select an arrow to go forward or backward." | https://learn.microsoft.com/en-us/power-bi/consumer/end-user-bookmarks | 2026-12-26

What it means here. Confirmed: a story as an ordered row of views (R-144), own order (R-145), steps forward and back (R-154), menus as an alternative to dragging (R-152). The largest gap: what is kept in the browser can be deleted by it (R-148, R-149), and Safari does so after seven days of use without a visit to the site (R-150). A site may ask to keep its data (R-151), without a promise. Storage also has a size limit (R-153). So a collection needs a way out and back in: a file, or a link that carries it. This is cheaper than accounts and also answers how to send one to somebody else, for which others use a link with a preview (R-147). Losing the oldest collection in silence (BI-120) is a fault to repair first. Everything in one place only (R-146) is not copied: a view may be in many collections.

## Personal layer

- R-155 | Personal layer | product | "Register to manage and store your data, data comparisons as favourites, create personalised dashboards or subscribe to email notifications on data updates." | https://data.ecb.europa.eu/help | 2026-12-26
- R-156 | Personal layer | product | "If you want to receive digests at a different frequency, receive only your favorite metrics in digests, or turn off alerts for specific metrics" | https://help.tableau.com/current/online/en-us/pulse_intro.htm | 2026-12-26
- R-157 | Personal layer | product | "Receive updates on the topics you follow as we publish them, at your preferred frequency." | https://ourworldindata.org/subscribe | 2026-12-26
- R-158 | Personal layer | practice | "we need to make sure that users can override these personalized settings if they go against their needs" | https://www.nngroup.com/articles/personalization/ | 2026-12-26
- R-159 | Personal layer | practice | "Alerts only work on data that is refreshed." | https://learn.microsoft.com/en-us/power-bi/explore-reports/end-user-alerts | 2026-12-26
- R-160 | Personal layer | standard | "Information to be provided where personal data are collected from the data subject" | https://gdpr-info.eu/art-13-gdpr/ | 2026-12-26
- R-161 | Personal layer | layout | "When a user has not designated any items as favorites or has not opened any files yet, containers meant to display lists of favorited or recently viewed items will be empty." | https://www.nngroup.com/articles/empty-state-interface-design/ | 2026-12-26

What it means here. Seen elsewhere: favourites, comparisons, own dashboards and mail on new data behind an account (R-155), mail by topic at a chosen rhythm (R-156, R-157). Accounts mean personal data and duties to inform (R-160). An alert is checked when data arrive (R-159), which happens outside this product. Proposal: no accounts before the portal is open to others; until then "changed since your last visit" on the home page, worked out in the browser. The history of visits it needs is kept already and feeds "most visited" on the page For you. The reader can undo what is personal (R-158), and an empty row teaches what fills it (R-161, built).

## Guide

- R-162 | Guide | product | "How should I cite your articles and other writing?" | https://ourworldindata.org/faqs | 2026-12-26
- R-163 | Guide | practice | "Tutorials interrupt users, don’t necessarily improve task performance, and are quickly forgotten." | https://www.nngroup.com/articles/onboarding-tutorials/ | 2026-12-26
- R-164 | Guide | practice | "Pull revelations show contextual tips that are relevant to the user’s task." | https://www.nngroup.com/articles/help-and-documentation/ | 2026-12-26
- R-165 | Guide | practice | "Professionals want clear, concise information devoid of unnecessary jargon or complex terms." | https://www.nngroup.com/articles/plain-language-experts/ | 2026-12-26
- R-166 | Guide | practice | "With 5 users, you almost always get close to user testing's maximum benefit-cost ratio." | https://www.nngroup.com/articles/how-many-test-users/ | 2026-12-26
- R-167 | Guide | standard | "Put help in the same place when it is on multiple pages." | https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html | 2026-12-26
- R-168 | Guide | layout | "they can be used only on devices with a mouse or keyboard" | https://www.nngroup.com/articles/tooltip-guidelines/ | 2026-12-26

What it means here. The largest gap: the guide stands in the menu for the owner's role only (BI-45), so an ordinary reader does not find it. Help belongs at a fixed place (R-167). It also has no page with questions on use and citing in plain words, as others have (R-162). Warning: tours are skipped and forgotten (R-163); short tips at the moment of need work better (R-164), and hover tips do not exist on a phone (R-168). So 17.2 is: short hints beside the controls, reachable by touch, linked to the guide page. Many of our pages on colours, components and testing serve the builders; plain language serves everybody, experts too (R-165). Proposal: reader's pages first and open to all, builder's pages apart. A test with five people finds most problems (R-166); it needs the owner.

## Public reading, API and embedding

- R-169 | Public reading, API and embedding | product | "The API is open and unrestricted - no API keys are required, so you can start using it immediately." | https://developer.ons.gov.uk/ | 2026-12-26
- R-170 | Public reading, API and embedding | product | "These APIs are free of charge programmatic access to statistical metadata and data." | https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction | 2026-12-26
- R-171 | Public reading, API and embedding | product | "simply append ".csv" to the URL to download the data or ".metadata.json" to retrieve the metadata" | https://docs.owid.io/projects/etl/api/chart-api/ | 2026-12-26
- R-172 | Public reading, API and embedding | product | "When you use Publish to web, anyone on the Internet can view your published report or visual." | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web | 2026-12-26
- R-173 | Public reading, API and embedding | practice | "to cap how many API calls a single client can make in a given time window" | https://developers.cloudflare.com/waf/rate-limiting-rules/ | 2026-12-26
- R-174 | Public reading, API and embedding | standard | "defines a standard, programming language-agnostic interface description for HTTP APIs" | https://spec.openapis.org/oas/latest.html | 2026-12-26
- R-175 | Public reading, API and embedding | standard | "This document defines a "problem detail" to carry machine-readable details of errors in HTTP response content" | https://www.rfc-editor.org/rfc/rfc9457 | 2026-12-26
- R-176 | Public reading, API and embedding | standard | "Best Practice 25: Provide complete documentation for your API" | https://www.w3.org/TR/dwbp/ | 2026-12-26
- R-177 | Public reading, API and embedding | layout | "concise instructions for interacting with our API and comprehensive Swagger documentation" | https://ukhsa-dashboard.data.gov.uk/access-our-data | 2026-12-26

What it means here. Others show the way: open data without a key (R-169, R-170), the data of any view by adding an ending to its address (R-171), documentation with examples (R-177, R-176). If opened: a described API (R-174), errors in the standard form (R-175), a limit per client (R-173). A public page exposes everything behind it (R-172); here only published figures are behind it. All of this waits for the security review (6.4) and the owner's decision, so it belongs to a late release.

## Example company dashboards

- R-178 | Example company dashboards | product | "Every new Metabase comes with an example dashboard, E-commerce insights, in the Examples collection" | https://www.metabase.com/docs/latest/dashboards/introduction | 2026-12-26
- R-179 | Example company dashboards | product | "On the Learning center page, under Sample reports, locate the Sales & Marketing Sample." | https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips | 2026-12-26
- R-180 | Example company dashboards | practice | "Dashboards vary widely based on their context and should be carefully designed to meet the needs of each use case." | https://carbondesignsystem.com/data-visualization/dashboards/ | 2026-12-26
- R-181 | Example company dashboards | layout | "Metabase admins can designate collections as “official” with the following effects:" | https://www.metabase.com/docs/latest/exploration-and-organization/collections | 2026-12-26
- none | Example company dashboards | standard | no standard on marking example data was found

What it means here. Tools ship one example so that a new user sees what is possible (R-178, R-179), sometimes with a mark that sets official content apart (R-181). Here the public figures are themselves the example. The dashboards on made-up company data answer another goal than the product's: other readers, other questions (R-180). Nothing is built. Recommendation: leave them out of this product; the owner decides.
