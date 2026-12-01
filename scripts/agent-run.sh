#!/usr/bin/env bash
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

run_quiet() {
  local label="$1"; shift
  local out rc
  out=$("$@" 2>&1)
  rc=$?
  if [ $rc -ne 0 ]; then
    echo "FAIL [$label] (exit $rc):"
    echo "$out" | tail -n 60
    return $rc
  fi
  return 0
}

cmd="${1:-verify}"
case "$cmd" in
  verify)
    run_quiet "compliance" python3 scripts/test_sites_compliance.py
    ;;
  test)
    run_quiet "compliance" python3 scripts/test_sites_compliance.py
    ;;
  build)
    echo "No build step configured."
    ;;
  deploy)
    python3 scripts/deploy_cloudflare_pages.py
    ;;
  clean)
    rm -rf dist build .next .pytest_cache __pycache__ coverage .wrangler/tmp
    ;;
  *)
    echo "Usage: $0 {verify|test|build|clean}" >&2
    exit 2
    ;;
esac
