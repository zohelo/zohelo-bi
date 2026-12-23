# Access, hosting and delivery

## BI-01 Only allowed accounts `observed`
- Given any hostname of the portal (bi.zohelo.com, the pages.dev name, any preview name)
- When someone opens it
- Then Cloudflare Access asks for a one-time PIN sign-in to an allowed email first (session 24 h), and a deploy fails when a checked hostname answers without redirecting to sign-in

Evidence: ops/ensure-platform.ts, .github/workflows/deploy.yml.

## BI-06 Cloudflare side matches the repository `observed`
- Given a deploy run
- When the setup step runs
- Then the Pages project, its runtime variables and secrets, the one-time PIN method, the sign-in policy, the Access app over all hostnames, the custom domain and its DNS record are created or updated to match, and running it again changes nothing

Evidence: ops/ensure-platform.ts.

## BI-07 Foreign DNS records are not touched `observed`
- Given bi.zohelo.com already has a DNS record that is not a CNAME
- When the setup step runs
- Then it stops with an error and changes no record

Evidence: ops/ensure-platform.ts.

## BI-08 The portal holds read keys only `observed`
- Given the deployed Functions
- When they read data
- Then they use the lakehouse read key pair and the catalog read token; no R2 binding and no write credential is set on the project

Evidence: ops/ensure-platform.ts, apps/portal/server/published.ts (D7).

## BI-09 Security headers `observed`
- Given any static response
- When the browser receives it
- Then it carries nosniff, strict-origin-when-cross-origin, a permissions policy denying camera, microphone and location, and denies framing; hashed assets are cached for a year as immutable

Evidence: apps/portal/public/_headers.

## BI-10 Not indexed by search engines `observed`
- Given the application page
- When a crawler reads it
- Then it asks not to be indexed

Evidence: apps/portal/index.html.

## BI-11 Main goes to production, a manual run to a preview `observed`
- Given a push to main, or a manual run on another branch
- When the deploy workflow runs
- Then install from the lockfile, lint, format, types, unit tests, dashboard check, build, platform setup, API smoke and deploy run in order; main goes to bi.zohelo.com and another branch to its preview name with live or sample data as chosen; deploys of one branch are queued, never cancelled

Evidence: .github/workflows/deploy.yml.

## BI-12 Each production deploy is released `observed`
- Given a successful deploy from main
- When the sign-in check has passed
- Then a release named bi-<date>-<time> with generated notes is created on the deployed commit

Evidence: .github/workflows/deploy.yml.

## BI-13 Merged branches are deleted `observed`
- Given a merged pull request, or the weekly sweep
- When the branch tip is still the merged commit and no open pull request uses it
- Then the branch is deleted; main and branches with newer commits are kept

Evidence: .github/workflows/branch-cleanup.yml.

## BI-14 Dependencies are pinned and updated weekly `observed`
- Given workflow actions and packages
- When a pull request or the weekly update runs
- Then actions are pinned to a full commit SHA with a version comment (checked), packages install from the lockfile, and grouped minor and patch update pull requests are opened weekly; major versions are left out

Evidence: ops/check-pins.sh, .github/dependabot.yml, package.json.

## BI-15 Vulnerabilities are reported privately `observed`
- Given a person who finds a vulnerability
- When they follow the security policy
- Then they report through private vulnerability reporting and get an acknowledgement within 7 days

Evidence: .github/SECURITY.md.

## BI-16 Dependencies have no known high advisory `inferred`
- Given a pull request
- When the check runs
- Then it fails on a high or critical advisory in the dependency tree. Not met today: no workflow runs an audit

Evidence: issue #33, .github/workflows/check.yml.

## Code paths and coverage

| Code path | Requirements |
|---|---|
| `ops/ensure-platform.ts` | BI-01, BI-06, BI-07, BI-08 |
| `.github/workflows/deploy.yml` | BI-01, BI-11, BI-12 |
| `.github/workflows/branch-cleanup.yml` | BI-13 |
| `.github/dependabot.yml` | BI-14 |
| `.github/workflows/check.yml` | BI-14, BI-16 |
| `.github/SECURITY.md` | BI-15 |
| `ops/check-pins.sh` | BI-14 |
| `apps/portal/public/_headers` | BI-09 |
| `apps/portal/index.html` | BI-10 |
| `apps/portal/public/favicon.svg` | BI-10 |
| `package.json, bun.lock, apps/portal/package.json, packages/*/package.json` | BI-14 |
| `tsconfig*.json, eslint.config.js, .prettierrc.json, .prettierignore, .gitignore, vitest.config.ts` | BI-207 |
| `.github/backlog/*` | none: planning data, not product behaviour |
| `.claude/agents/ui-ux-designer.md` | none: agent instructions |
| `.spec-engine/*` | none: earlier audit output |
| `README.md` | none: documentation |
