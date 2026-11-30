#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-04-springboot-v0.4"
export P4_DB_URL="${P4_DB_URL:-jdbc:postgresql://localhost:5432/practice45}"
export P4_DB_USER="${P4_DB_USER:-$USER}"
export P4_DB_PASSWORD="${P4_DB_PASSWORD:-}"
echo '[FAILURE] lesson 16 controlled failure'
work=$(mktemp -d /tmp/p45-l16.XXXX); trap 'rm -rf "$work"' EXIT; cp -R "$project/." "$work/"
sed -i.bak 's/@RequestMapping("\/api")/@RequestMapping("\/backend")/' "$work/src/main/java/edu/ynu/practice4/web/HealthController.java"
rm "$work/src/main/java/edu/ynu/practice4/web/HealthController.java.bak"
if mvn -q -f "$work/pom.xml" test >/tmp/p45-l16.log 2>&1; then echo UNEXPECTED; exit 1; fi
grep -E -m1 'Status expected|expected:<200>|404' /tmp/p45-l16.log
mvn -q -f "$project/pom.xml" test
echo 'LESSON16 FAILURE-RECOVERY PASS'
