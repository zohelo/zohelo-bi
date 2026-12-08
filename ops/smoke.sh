#!/usr/bin/env bash
# Serves the built portal and its API locally (wrangler pages dev) against the real lakehouse
# and checks every endpoint answers with rows.
set -euo pipefail
cd "$(dirname "$0")/../apps/portal"
# shellcheck source=ops/pages-dev.sh
. ../../ops/pages-dev.sh
start_pages_dev 8788

fail=0
results=()
check() {  # title, path, jq expression giving a count
  local out code count
  code=$(curl -s -o /tmp/smoke.json -w '%{http_code}' "http://localhost:8788$2")
  count=$(jq -r "$3" /tmp/smoke.json 2>/dev/null || echo "?")
  if [ "$code" = 200 ] && [ "$count" != "0" ] && [ "$count" != "?" ]; then
    results+=("$1: $count")
  else
    echo "::error title=smoke ${1//,/;}::HTTP $code; $count $(head -c 300 /tmp/smoke.json)"
    fail=1
  fi
}
code=$(curl -s -o /tmp/page.html -w '%{http_code}' http://localhost:8788/explore)
if [ "$code" = 200 ] && grep -q 'id="root"' /tmp/page.html; then echo "::notice title=smoke page::HTTP 200 (SPA route)"; else echo "::error title=smoke page::HTTP $code"; fail=1; fi
check "catalog" "/api/catalog" 'length'
# What the live provider reads (contract v2, apps/portal/src/api.ts).
check "v2 catalog" "/api/published/v2/catalog" '.kpis | length'
check "v2 latest" "/api/published/v2/latest" '.values | length'
check "v2 calendar" "/api/published/v2/calendar" '.releases | length'
printf '%s\n' "${results[@]}" >> "${GITHUB_STEP_SUMMARY:-/dev/null}"
summary=$(printf '%s; ' "${results[@]}")
echo "::notice title=smoke passed (${#results[@]} checks)::${summary//,/}"
exit $fail
