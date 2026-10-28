#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; lab="${1:-/private/tmp/practice2-conflict-resolution}"
"$here/run_conflict_lab.sh" "$lab"
printf '快速检查：mvn -q clean test\n发布检查：mvn clean test package\n' > "$lab/RUN.md"
git -C "$lab" add RUN.md; git -C "$lab" commit -qm 'merge: preserve quick and release build purposes'
git -C "$lab" diff --check
! grep -R -E '^(<<<<<<<|=======|>>>>>>>)' "$lab" --exclude-dir=.git
parents=$(git -C "$lab" show -s --format=%P HEAD | wc -w | tr -d ' '); test "$parents" = 2
echo 'L09-AC-02 PASS: content conflict resolved with both valid intentions and a two-parent merge'
