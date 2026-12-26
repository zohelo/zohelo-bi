# Open questions from the issue audit

## bi


### Q1 What should production do with dashboard parts that have no published data? Today at most 153 of 458 cards can have data; transport and state pages have none; cards show the raw indicator key and key-figure tiles disappear.

- A: Keep every card and tile with "brak danych"
- B: Hide cards, tiles and pages without data until published
- C: Remove those dashboard files until the data exist

Blocks: Tile behaviour (BI-02 against BI-87), dashboard cleanup tickets.
Recommendation: B: readers see only what works, and the coverage report shows what is hidden.

### Q2 Do you still want the portfolio space on demo data inside bi.zohelo.com, given that production shows only published data?

- A: No: drop it from bi
- B: Yes: a separately labelled /portfolio space on demo data
- C: Yes, but as a separate site

Blocks: #28, #55, #56, #57.
Recommendation: C: bi keeps one rule, real data only.

### Q3 Is public read-only access to bi.zohelo.com still the goal for the next phase?

- A: No: stays behind sign-in; close the public API work
- B: Yes: after the security audit, pages and API
- C: Only a public API and embeds

Blocks: #25, #45, #49 and the priority of #36, #79, #80.
Recommendation: B: keep the audit first, as decided on 27 Oct.

### Q4 Where should the security audit result live, given that docs/ holds no dated report files (Z3)?

- A: One undated docs/security-audit.md, kept current
- B: Issues only, no file
- C: Private security advisories

Decided by the architect, 26 Dec 2026 (the owner can overrule): A. One undated `docs/security-audit.md`: it keeps the one-source rule, and high findings are fixed before it is published.

Blocks: #36, #79.
Recommendation: A: one source of truth; publish it only after high findings are fixed.

### Q5 Should the preview switches (user or admin role, home design variants) stay in the production account panel?

- A: Remove them and pick one home design
- B: Keep them in production
- C: Show them only in previews and sample mode

Decided by the architect, 26 Dec 2026 (the owner can overrule): C. Preview switches only in previews and sample mode: readers never need them, and designs can still be compared.

Blocks: A ticket to clean the account panel.
Recommendation: C: you can still compare designs, readers do not see them.

### Q6 The account panel says all data stays open without signing in, but the portal asks every visitor to sign in. Change the text?

- A: Remove the sentence until the portal is public
- B: Keep it as the future promise
- C: Replace the panel with "who is signed in" only

Decided by the architect, 26 Dec 2026 (the owner can overrule): A. Remove the sentence until the portal is public: it is not true today.

Blocks: A small text ticket.
Recommendation: A: it is not true today.

### Q7 Should the API routes the portal does not use (published/catalog and published/kpi/<key>/latest of contract v1) be removed?

- A: Remove them and the v1 validators
- B: Keep them
- C: Keep them until the public API is decided

Decided by the architect, 26 Dec 2026 (the owner can overrule): A. Remove the unused contract v1 routes and validators: nothing in the portal calls them, and there is less to audit.

Blocks: Scope of the security audit and a cleanup ticket.
Recommendation: A: less surface to audit.
