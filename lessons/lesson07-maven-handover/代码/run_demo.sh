#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "$0")" && pwd)"
cd "$script_dir"

echo '=== 1/4 环境检查 ==='
./practice-02-maven/verify_environment.sh

echo '=== 2/4 正常构建与仓库内容检查 ==='
./practice-02-maven/run_checks.sh

echo '=== 3/4 JAR内容检查 ==='
./inspect_jar.sh

echo '=== 4/4 三类故障与正式基线重建 ==='
./run_failure_labs.sh

echo 'LESSON07 DEMO PASS'
