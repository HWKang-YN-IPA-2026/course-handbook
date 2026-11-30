#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-04-springboot-v1.0"
export P4_DB_URL="${P4_DB_URL:-jdbc:postgresql://localhost:5432/practice45}"
export P4_DB_USER="${P4_DB_USER:-$USER}"
export P4_DB_PASSWORD="${P4_DB_PASSWORD:-}"
echo '[FAILURE] lesson 18 controlled failure'
work=$(mktemp -d /tmp/p45-l18.XXXX); trap 'rm -rf "$work"' EXIT; cp -R "$project/." "$work/"
sed -i.bak 's/allowedOrigins(origin)/allowedOrigins("*")/' "$work/src/main/java/edu/ynu/practice4/config/WebConfig.java"
rm "$work/src/main/java/edu/ynu/practice4/config/WebConfig.java.bak"
grep -F 'allowedOrigins("*")' "$work/src/main/java/edu/ynu/practice4/config/WebConfig.java" >/dev/null
echo 'SECURITY GATE FAILED: wildcard origin'
! grep -F 'allowedOrigins("*")' "$project/src/main/java/edu/ynu/practice4/config/WebConfig.java"
mvn -q -f "$project/pom.xml" test
echo 'LESSON18 FAILURE-RECOVERY PASS'
