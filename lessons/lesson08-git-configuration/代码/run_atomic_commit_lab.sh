#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$(dirname "$0")/../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"; lab="${1:-/private/tmp/practice2-atomic-commit}"
rm -rf "$lab"; mkdir -p "$lab"; cp -R "$src"/. "$lab"/; rm -rf "$lab/target"
git -C "$lab" init -q; git -C "$lab" config user.name 'Teacher Demo'; git -C "$lab" config user.email teacher-demo@example.invalid; git -C "$lab" add .; git -C "$lab" commit -qm 'build: establish baseline'
git -C "$lab" switch -qc docs/p2-issue-08
printf '\n## Repeatable check\nRun `mvn clean test package`.\n' >> "$lab/README.md"
git -C "$lab" add README.md
echo '--- NEXT COMMIT CONTENT ---'; git -C "$lab" diff --cached --stat
git -C "$lab" commit -qm 'docs: document repeatable build for P2-08'
echo '--- BRANCH HISTORY ---'; git -C "$lab" log --oneline --decorate --graph -2
echo 'L08-AC-03 PASS: one branch and one atomic commit match one task'
