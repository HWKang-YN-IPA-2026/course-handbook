#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; lab="${1:-/private/tmp/practice2-semantic-recovery}"
"$here/semantic_conflict_lab.sh" "$lab"
sed -i.bak 's/enrolled >= capacity - 1/enrolled == capacity/' "$lab/src/main/java/edu/ynu/practice2/EnrollmentPolicy.java"; rm "$lab/src/main/java/edu/ynu/practice2/EnrollmentPolicy.java.bak"
git -C "$lab" add .; git -C "$lab" commit -qm 'fix: preserve last-seat business rule after merge'
(cd "$lab" && mvn -q clean test package)
echo 'L09-AC-03 PASS: semantic conflict repaired and full regression passed'
