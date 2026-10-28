#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$(dirname "$0")/../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"
lab="${1:-/private/tmp/practice2-state-lab}"
rm -rf "$lab"; mkdir -p "$lab"; cp -R "$src"/. "$lab"/; rm -rf "$lab/target"
git -C "$lab" init -q; git -C "$lab" config user.name 'Teacher Demo'; git -C "$lab" config user.email 'teacher-demo@example.invalid'
git -C "$lab" add .; git -C "$lab" commit -qm 'build: establish Maven baseline'
printf '\n课堂观察：工作区修改。\n' >> "$lab/README.md"
echo '--- WORKTREE ---'; git -C "$lab" status --short; git -C "$lab" diff --stat
git -C "$lab" add README.md
echo '--- STAGED ---'; git -C "$lab" status --short; git -C "$lab" diff --cached --stat
git -C "$lab" commit -qm 'docs: record worktree observation'
echo '--- COMMITTED ---'; git -C "$lab" status --short; git -C "$lab" log --oneline -2
echo "STATE LAB PASS: $lab"
