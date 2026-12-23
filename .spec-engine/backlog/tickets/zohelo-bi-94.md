## Goal
Require a pull request and a green check before anything reaches main.

## Requirements
- BI-217
- BI-05

## Files to change
- none

## New files
- none

## Scenarios
- S-BI-217-1 | Given the ruleset is active | When the rules for main are read | Then they include pull_request, required_status_checks with context check, and non_fast_forward
- S-BI-217-2 | Given a pull request whose check is red | When someone tries to merge it | Then the merge is blocked

## Severity
none

## Blocked by
- none

## Context
Read on 23 Dec 2026: no rule applies to main. This is a repository setting that only the owner can change; an agent verifies it.

## Steps
1. Owner: Settings, Rules, Rulesets, new branch ruleset "main", active, default branch: require a pull request (0 approvals), require status check "check", block force pushes.
2. Agent: read the rules for main, quote them on the issue and close it.

## Verify
- `gh api repos/zohelo/zohelo-bi/rules/branches/main --jq '[.[].type]'` lists pull_request, required_status_checks and non_fast_forward

## Out of scope
- Required reviewers
