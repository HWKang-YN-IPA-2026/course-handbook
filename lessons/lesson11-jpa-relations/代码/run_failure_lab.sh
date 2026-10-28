#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
source_project="$here/practice-03-jpa-v0.2"
work="$(mktemp -d /tmp/p3-l11.XXXXXX)"; trap 'rm -rf "$work"' EXIT
cp -R "$source_project/." "$work/"
sed -i.bak 's/@JoinColumn(name="student_no")/@JoinColumn(name="student_no",referencedColumnName="missing_student_key")/' "$work/src/main/java/edu/ynu/practice3/entity/Enrollment.java"
rm "$work/src/main/java/edu/ynu/practice3/entity/Enrollment.java.bak"
export P3_DB_URL="${P3_DB_URL:-jdbc:postgresql://localhost:5432/practice3_jpa}" P3_DB_USER="${P3_DB_USER:-$USER}" P3_DB_PASSWORD="${P3_DB_PASSWORD:-}"
echo '[FAILURE] 关联映射引用不存在的目标列'
if mvn -q -f "$work/pom.xml" test >/tmp/p3-l11-failure.log 2>&1; then echo 'UNEXPECTED: failure command returned 0'; exit 1; fi
grep -E -m1 'missing_student_key|referenced column|MappingException|AnnotationException' /tmp/p3-l11-failure.log || tail -n 8 /tmp/p3-l11-failure.log
echo '[RECOVERY] 使用正式映射重跑同一测试目标'
mvn -q -f "$source_project/pom.xml" test
echo 'LESSON11 FAILURE-RECOVERY PASS'
