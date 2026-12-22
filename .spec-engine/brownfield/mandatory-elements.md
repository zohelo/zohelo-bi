# Mandatory elements of zohelo-bi (approved by the owner 22 Dec 2026, `confirmed`)

The data platform's lists are in zohelo-data `.spec-engine/brownfield/mandatory-elements.md`.

| # | Element |
|---|---|
| Z1 | Every kind of page is in the UI check |
| Z2 | Every module of data, API and packages has a unit test |
| Z3 | No dated report file in `docs/` (history lives in git; one source of truth) |
| Z4 | Every link in the documents resolves |
| Z5 | Sign-in on every hostname |
| Z6 | Production never shows sample data |
| Z7 | Every change is checked before merge |

Z1 to Z4 are measured in `bi-portal/gaps.md`; Z5 to Z7 are met by the workflows (`bi-portal/requirements.md`).
Z2 counts a module as tested when a test imports it; the chart code is also exercised by the UI check.
