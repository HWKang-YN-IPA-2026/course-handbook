#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
for c in java mvn psql; do command -v "$c" >/dev/null || { echo "MISSING: $c"; exit 1; }; done
project="$here/practice-03-jpa-v0.1"
export P3_DB_URL="${P3_DB_URL:-jdbc:postgresql://localhost:5432/practice3_jpa}"
export P3_DB_USER="${P3_DB_USER:-$USER}"
export P3_DB_PASSWORD="${P3_DB_PASSWORD:-}"
mvn -q -f "$project/pom.xml" clean test package
echo 'LESSON10 DEMO PASS (P3-AC-01至05)'
