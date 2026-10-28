#!/usr/bin/env bash
set -euo pipefail
source_dir="$(cd "$(dirname "$0")/practice-02-maven" && pwd)"
lab_root="${1:-/private/tmp/practice2-maven-failures}"
trap 'rm -rf "$source_dir/target"' EXIT
rm -rf "$lab_root"; mkdir -p "$lab_root"

run_case() {
  local name="$1"; shift
  cp -R "$source_dir" "$lab_root/$name"; rm -rf "$lab_root/$name/target"
  "$@" "$lab_root/$name"
}
compile_failure() { printf '\nthis is not java;\n' >> "$1/src/main/java/edu/ynu/practice2/EnrollmentPolicy.java"; }
test_failure() { sed -i.bak 's/Result.CLASS_FULL, policy.enroll(true, 2, 2)/Result.ENROLLED, policy.enroll(true, 2, 2)/' "$1/src/test/java/edu/ynu/practice2/EnrollmentPolicyTest.java"; rm "$1"/src/test/java/edu/ynu/practice2/*.bak; }
dependency_failure() { sed -i.bak 's/<junit.version>5.11.4<\//<junit.version>0.0.0-invalid<\//' "$1/pom.xml"; rm "$1/pom.xml.bak"; }

run_case compile-failure compile_failure
run_case test-failure test_failure
run_case dependency-failure dependency_failure

for name in compile-failure test-failure dependency-failure; do
  set +e
  (cd "$lab_root/$name" && mvn -q test) >"$lab_root/$name.log" 2>&1
  status=$?
  set -e
  test "$status" -ne 0
  echo "$name EXIT=$status"
  grep -m 2 -E '\[ERROR\]|Failures:|Could not resolve' "$lab_root/$name.log" || true
done
echo "FAILURE LABS READY: $lab_root"

# 正式基线从未被修改；以干净构建确认恢复结果。
"$source_dir/run_checks.sh"
echo 'P2-AC-05 PASS: failure isolated and formal baseline rebuilt'
