#!/usr/bin/env bash
set -euo pipefail
for command in java mvn git; do command -v "$command" >/dev/null || { echo "MISSING: $command"; exit 1; }; echo "FOUND: $command -> $(command -v "$command")"; done
java -version
mvn -version
git --version
echo 'P2 ENVIRONMENT READY'
