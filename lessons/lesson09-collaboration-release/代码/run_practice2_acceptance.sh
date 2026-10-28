#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
bash "$root/lesson07-maven-handover/代码/run_demo.sh"
bash "$root/lesson08-git-configuration/代码/run_lesson08_demo.sh"
bash "$root/lesson09-collaboration-release/代码/run_lesson09_demo.sh"
echo 'PRACTICE-02 ACCEPTANCE PASSED: P2-v0.1 to practice-2-v1.0 reproduced'
