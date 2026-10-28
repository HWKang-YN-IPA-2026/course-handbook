#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
for c in git bash mvn java; do command -v "$c" >/dev/null || { echo "MISSING: $c"; exit 1; }; done
"$here/run_config_audit_lab.sh"
"$here/run_state_lab.sh"
"$here/run_restore_lab.sh"
"$here/run_atomic_commit_lab.sh"
"$here/run_remote_sync_lab.sh"
"$here/run_non_fast_forward_lab.sh"
echo 'LESSON08 DEMO PASS (L08-AC-01..04)'
