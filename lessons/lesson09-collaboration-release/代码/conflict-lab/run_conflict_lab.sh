#!/usr/bin/env bash
set -euo pipefail
source_dir="$(cd "$(dirname "$0")/../../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"
lab_dir="${1:-/private/tmp/practice2-conflict-lab}"
rm -rf "$lab_dir"; mkdir -p "$lab_dir"; cp -R "$source_dir"/. "$lab_dir"/; rm -rf "$lab_dir/target"
git -C "$lab_dir" init -q; git -C "$lab_dir" config user.name 'Teacher Demo'; git -C "$lab_dir" config user.email 'teacher-demo@example.invalid'
printf '构建命令：mvn test\n' > "$lab_dir/RUN.md"
git -C "$lab_dir" add .; git -C "$lab_dir" commit -qm 'build: establish conflict baseline'
git -C "$lab_dir" switch -qc docs/build-command; printf '构建命令：mvn clean test package\n' > "$lab_dir/RUN.md"; git -C "$lab_dir" commit -qam 'docs: document full Maven build'
git -C "$lab_dir" switch -q main 2>/dev/null || git -C "$lab_dir" switch -q master
git -C "$lab_dir" switch -qc test/repeatable-build; printf '构建命令：mvn -q clean test\n' > "$lab_dir/RUN.md"; git -C "$lab_dir" commit -qam 'test: document repeatable test command'
set +e; git -C "$lab_dir" merge docs/build-command; merge_status=$?; set -e
test "$merge_status" -ne 0
echo "L09-AC-02 READY: conflict reproduced in $lab_dir/RUN.md"
echo 'Resolve the file, run mvn clean test package, then git add and git commit.'
