#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mvn -q clean test package
test -f target/practice-02-collaboration-0.1.0.jar
echo 'P2-AC-02 PASS: Maven clean test package'
if find . -path './target' -prune -o -type f \( -name '.DS_Store' -o -name '*.iml' -o -name 'config.properties' \) -print | grep -q .; then echo 'P2-AC-04 FAIL'; exit 1; fi
echo 'P2-AC-04 PASS: repository content clean'
