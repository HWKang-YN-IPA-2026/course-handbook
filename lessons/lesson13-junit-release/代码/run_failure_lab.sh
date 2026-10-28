#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
source_project="$here/practice-03-jpa-v1.0"
work="$(mktemp -d /tmp/p3-l13.XXXXXX)"; trap 'rm -rf "$work"' EXIT
cp -R "$source_project/." "$work/"
sed -i.bak 's/used>=tc\.getCapacity()/used>tc.getCapacity()/g' "$work/src/main/java/edu/ynu/practice3/service/EnrollmentService.java"
rm "$work/src/main/java/edu/ynu/practice3/service/EnrollmentService.java.bak"
export P3_DB_URL="${P3_DB_URL:-jdbc:postgresql://localhost:5432/practice3_jpa}" P3_DB_USER="${P3_DB_USER:-$USER}" P3_DB_PASSWORD="${P3_DB_PASSWORD:-}"
echo '[FAILURE] 制造容量边界 off-by-one，预期JUnit失败'
if mvn -q -f "$work/pom.xml" test >/tmp/p3-l13-failure.log 2>&1; then echo 'UNEXPECTED: failure command returned 0'; exit 1; fi
grep -E -m1 'CLASS_FULL|expected:|Tests run:' /tmp/p3-l13-failure.log || tail -n 8 /tmp/p3-l13-failure.log
echo '[RECOVERY] 恢复 >= 边界并重跑同一测试目标'
mvn -q -f "$source_project/pom.xml" test
echo 'LESSON13 FAILURE-RECOVERY PASS'
