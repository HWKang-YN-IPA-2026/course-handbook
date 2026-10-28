#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$(dirname "$0")/../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"; lab="${1:-/private/tmp/practice2-restore-lab}"
rm -rf "$lab"; mkdir -p "$lab"; cp -R "$src"/. "$lab"/; rm -rf "$lab/target"
git -C "$lab" init -q; git -C "$lab" config user.name 'Teacher Demo'; git -C "$lab" config user.email teacher-demo@example.invalid; git -C "$lab" add .; git -C "$lab" commit -qm 'build: establish baseline'
printf '\n课堂观察\n' >> "$lab/README.md"; git -C "$lab" add README.md
echo '--- STAGED BY MISTAKE ---'; git -C "$lab" status --short
git -C "$lab" restore --staged README.md
echo '--- UNSTAGED, CONTENT KEPT ---'; git -C "$lab" status --short; grep '课堂观察' "$lab/README.md"
git -C "$lab" restore README.md
echo '--- WORKTREE RESTORED ---'; test -z "$(git -C "$lab" status --short)"
echo 'L08-AC-02 PASS: staged and worktree recovery selected from actual state'
