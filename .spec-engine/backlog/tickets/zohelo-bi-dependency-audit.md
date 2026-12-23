## Goal
Fail the check when a dependency has a high or critical advisory.

## Requirements
- BI-16

## Files to change
- .github/workflows/check.yml

## New files
- none

## Scenarios
- S-BI-16-1 | Given the current lockfile | When the check runs | Then the audit step runs and passes, or lists the high and critical advisories and fails
- S-BI-16-2 | Given a moderate advisory only | When the check runs | Then the check passes

## Severity
none

## Blocked by
- none

## Context
Issue #33 asks for zero high or critical advisories on main; nothing checks it. If the first run finds one, fix it in the same pull request or stop and report it.

## Steps
1. Add a step after install: `bun audit --audit-level=high`.

## Verify
- The step appears green in the pull request check

## Out of scope
- Audit of tests/screen-reader, which has its own npm lockfile
