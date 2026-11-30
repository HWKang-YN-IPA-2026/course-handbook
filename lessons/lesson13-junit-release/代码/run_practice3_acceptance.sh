#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
for n in 10 11 12 13; do bash "$root/第${n}次课/代码/run_lesson${n}_demo.sh"; done
echo 'PRACTICE-03 ACCEPTANCE PASSED: v0.1, v0.2, v0.4 and practice-3-v1.0 verified'
