#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-04-springboot-v0.2"
for command_name in java mvn psql; do command -v "$command_name" >/dev/null || { echo "MISSING: $command_name"; exit 1; }; done
export P4_DB_URL="${P4_DB_URL:-jdbc:postgresql://localhost:5432/practice45}"
export P4_DB_USER="${P4_DB_USER:-$USER}"
export P4_DB_PASSWORD="${P4_DB_PASSWORD:-}"
mvn -q -f "$project/pom.xml" clean test package
echo 'LESSON15 DEMO PASS (P4-AC-06至10)'
