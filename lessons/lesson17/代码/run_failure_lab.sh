#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-04-springboot-v0.8"
export P4_DB_URL="${P4_DB_URL:-jdbc:postgresql://localhost:5432/practice45}"
export P4_DB_USER="${P4_DB_USER:-$USER}"
export P4_DB_PASSWORD="${P4_DB_PASSWORD:-}"
echo '[FAILURE] lesson 17 controlled failure'
work=$(mktemp -d /tmp/p45-l17.XXXX); trap 'rm -rf "$work"' EXIT; cp -R "$project/." "$work/"
sed -i.bak 's/@Valid @RequestBody/@RequestBody/' "$work/src/main/java/edu/ynu/practice4/web/CourseSelectionController.java"
rm "$work/src/main/java/edu/ynu/practice4/web/CourseSelectionController.java.bak"
if mvn -q -f "$work/pom.xml" test >/tmp/p45-l17.log 2>&1; then echo UNEXPECTED; exit 1; fi
grep -E -m1 'expected:<400>|Status expected|Failures:' /tmp/p45-l17.log
mvn -q -f "$project/pom.xml" test
echo 'LESSON17 FAILURE-RECOVERY PASS'
