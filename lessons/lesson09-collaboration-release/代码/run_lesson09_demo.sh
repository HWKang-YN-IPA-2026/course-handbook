#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
lesson07_target="$here/../../lesson07-maven-handover/代码/practice-02-maven/target"
trap 'rm -rf "$lesson07_target"' EXIT
for c in git bash mvn java python3 sed; do command -v "$c" >/dev/null || { echo "MISSING: $c"; exit 1; }; done
"$here/pr_review_lab.sh"
"$here/conflict-lab/resolve_conflict_lab.sh"
"$here/semantic_conflict_recovery.sh"
bash "$here/../../lesson07-maven-handover/代码/practice-02-maven/run_checks.sh"
echo 'LESSON09 DEMO PASS (L09-AC-01..03)'
