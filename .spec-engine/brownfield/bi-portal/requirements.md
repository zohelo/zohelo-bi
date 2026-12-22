# BI portal: baseline requirements (draft)

Module: the whole of zohelo-bi (bi.zohelo.com). Layout and design are in `README.md` and `docs/`, and are not
repeated here. Tags: `observed` (seen in code or files), `inferred`, `confirmed` (owner). Counts are in
`inventory.md` and `gaps.md`. The portal was not opened or run for this audit.

## BI-01 Only allowed accounts `observed`
- Given any hostname of the portal
- When someone opens it
- Then Cloudflare Access asks for sign-in first, and a deploy fails when a hostname answers without it

Evidence: `ops/ensure-platform.ts`, `.github/workflows/deploy.yml`. Enforced by: deploy. Live settings not checked.

## BI-02 Production shows only published data `observed`
- Given a KPI that is not published
- When a page shows it
- Then it says "brak danych", never a sample number, and a draft KPI is marked

Evidence: `docs/architecture.md` (O37), `ops/check-live-build.sh`. Enforced by: build.

## BI-03 The portal reads the published contract `observed`
- Given a published file
- When the API reads it
- Then it is validated against the contract before it is served

Evidence: `apps/portal/server/published.ts`, `packages/semantic`. The contract is owned by zohelo-data
(`docs/published.md`). The measure catalogue route reads a table directly and is not a published file (`observed`).

## BI-04 Dashboards are declared, not coded `observed`
- Given a domain dashboard
- When it changes
- Then only its YAML changes, and the check validates it

Evidence: `dashboards/domains/*.yaml`, `ops/check-dashboards.ts`. Enforced by: check.

## BI-05 Every change is checked before merge `observed`
- Given a pull request
- When it is checked
- Then lint, format, types, unit tests, dashboard check, build, API smoke test, accessibility and UI checks run

Evidence: `.github/workflows/check.yml`. Enforced by: workflow. The smoke and accessibility steps need the storage
account, which is switched off on 22 Dec 2026 (`inferred` to fail until it is back).
