#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/../../.." && pwd)"
for n in 19 20 21 22; do "$root/课程方案/第${n}次课/代码/run_lesson${n}_demo.sh"; done
echo 'PRACTICE-05 ACCEPTANCE PASSED: v0.1, v0.2, v0.4 and v1.0 verified'
