#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
bash "$root/lesson10-jpa-foundations/代码/run_lesson10_demo.sh"
bash "$root/lesson11-jpa-relations/代码/run_lesson11_demo.sh"
bash "$root/lesson12-dao-jpql/代码/run_lesson12_demo.sh"
bash "$root/lesson13-junit-release/代码/run_lesson13_demo.sh"
echo 'PRACTICE-03 ACCEPTANCE PASSED: v0.1, v0.2, v0.4 and practice-3-v1.0 verified'
