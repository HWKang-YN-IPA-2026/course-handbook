#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
source_project="$here/practice-03-jpa-v0.4"
work="$(mktemp -d /tmp/p3-l12.XXXXXX)"; trap 'rm -rf "$work"' EXIT
cp -R "$source_project/." "$work/"
sed -i.bak 's/e\.student\.studentNo=:no/e.student.unknownNumber=:no/' "$work/src/main/java/edu/ynu/practice3/dao/EnrollmentDao.java"
rm "$work/src/main/java/edu/ynu/practice3/dao/EnrollmentDao.java.bak"
export P3_DB_URL="${P3_DB_URL:-jdbc:postgresql://localhost:5432/practice3_jpa}" P3_DB_USER="${P3_DB_USER:-$USER}" P3_DB_PASSWORD="${P3_DB_PASSWORD:-}"
echo '[FAILURE] JPQL引用不存在属性'
if mvn -q -f "$work/pom.xml" test >/tmp/p3-l12-failure.log 2>&1; then echo 'UNEXPECTED: failure command returned 0'; exit 1; fi
grep -E -m1 'unknownNumber|SemanticException|Could not resolve attribute' /tmp/p3-l12-failure.log || tail -n 8 /tmp/p3-l12-failure.log
echo '[RECOVERY] 恢复正式JPQL并重跑同一测试目标'
mvn -q -f "$source_project/pom.xml" test
echo 'LESSON12 FAILURE-RECOVERY PASS'
