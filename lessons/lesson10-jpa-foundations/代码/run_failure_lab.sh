#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-03-jpa-v0.1"
export P3_DB_USER="${P3_DB_USER:-$USER}"
export P3_DB_PASSWORD="${P3_DB_PASSWORD:-}"
echo '[FAILURE] 使用不可达端口复现连接失败'
if P3_DB_URL='jdbc:postgresql://localhost:1/practice3_jpa' mvn -q -f "$project/pom.xml" test >/tmp/p3-l10-failure.log 2>&1; then
  echo 'UNEXPECTED: failure command returned 0'; exit 1
fi
grep -E -m1 'Connection refused|JDBCConnectionException|Unable to open JDBC Connection' /tmp/p3-l10-failure.log || tail -n 8 /tmp/p3-l10-failure.log
echo '[RECOVERY] 恢复正式URL并重跑同一测试目标'
P3_DB_URL="${P3_DB_URL:-jdbc:postgresql://localhost:5432/practice3_jpa}" mvn -q -f "$project/pom.xml" test
echo 'LESSON10 FAILURE-RECOVERY PASS'
