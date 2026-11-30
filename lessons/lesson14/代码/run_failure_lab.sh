#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-04-springboot-v0.1"
export P4_DB_URL="${P4_DB_URL:-jdbc:postgresql://localhost:5432/practice45}"
export P4_DB_USER="${P4_DB_USER:-$USER}"
export P4_DB_PASSWORD="${P4_DB_PASSWORD:-}"
echo '[FAILURE] lesson 14 controlled failure'
bad='jdbc:postgresql://localhost:1/practice45'
if P4_DB_URL="$bad" mvn -q -f "$project/pom.xml" test >/tmp/p45-l14.log 2>&1; then echo UNEXPECTED; exit 1; fi
grep -E -m1 'Connection refused|JDBCConnectionException' /tmp/p45-l14.log
mvn -q -f "$project/pom.xml" test
echo 'LESSON14 FAILURE-RECOVERY PASS'
