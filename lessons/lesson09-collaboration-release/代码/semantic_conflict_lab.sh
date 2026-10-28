#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$(dirname "$0")/../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"; lab="${1:-/private/tmp/practice2-semantic-conflict}"
rm -rf "$lab"; mkdir -p "$lab"; cp -R "$src"/. "$lab"/; rm -rf "$lab/target"
git -C "$lab" init -q; git -C "$lab" config user.name 'Teacher Demo'; git -C "$lab" config user.email teacher-demo@example.invalid; git -C "$lab" add .; git -C "$lab" commit -qm 'build: baseline'
git -C "$lab" switch -qc feature/capacity-rule; sed -i.bak 's/enrolled == capacity/enrolled >= capacity - 1/' "$lab/src/main/java/edu/ynu/practice2/EnrollmentPolicy.java"; rm "$lab"/src/main/java/edu/ynu/practice2/*.bak; git -C "$lab" commit -qam 'feat: reserve the last seat'
git -C "$lab" switch -q master; git -C "$lab" switch -qc test/last-seat; python3 - "$lab" <<'PY'
from pathlib import Path
import sys
p=Path(sys.argv[1])/'src/test/java/edu/ynu/practice2/LastSeatTest.java'
p.write_text('''package edu.ynu.practice2;\nimport static org.junit.jupiter.api.Assertions.assertEquals;\nimport org.junit.jupiter.api.Test;\nclass LastSeatTest { @Test void allowsLastSeat(){ assertEquals(Result.ENROLLED,new EnrollmentPolicy().enroll(true,2,1)); } }\n''')
PY
git -C "$lab" add .; git -C "$lab" commit -qm 'test: protect the last available seat'; git -C "$lab" merge -q feature/capacity-rule
set +e; (cd "$lab" && mvn -q test) >"$lab/test.log" 2>&1; status=$?; set -e
test "$status" -ne 0
echo 'TEXT MERGE PASS; REGRESSION FAILS'
grep -m 2 -E 'Failures:|expected:' "$lab/test.log" || true
echo "SEMANTIC CONFLICT READY: $lab"
