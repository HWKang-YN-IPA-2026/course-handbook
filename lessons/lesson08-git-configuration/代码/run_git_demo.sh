#!/usr/bin/env bash
set -euo pipefail
source_dir="$(cd "$(dirname "$0")/../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"
demo_dir="${1:-/private/tmp/practice2-git-demo}"
rm -rf "$demo_dir"
mkdir -p "$demo_dir"
cp -R "$source_dir"/. "$demo_dir"/
rm -rf "$demo_dir/target"
git -C "$demo_dir" init -q
git -C "$demo_dir" config user.name 'Teacher Demo'
git -C "$demo_dir" config user.email 'teacher-demo@example.invalid'
git -C "$demo_dir" add .
git -C "$demo_dir" commit -qm 'build: establish P2-v0.1 Maven baseline'
git -C "$demo_dir" switch -qc feature/p2-test-full-class
printf '\n# issue: add full-class evidence\n' >> "$demo_dir/README.md"
git -C "$demo_dir" add README.md
git -C "$demo_dir" commit -qm 'docs: record full-class evidence task'
git -C "$demo_dir" log --oneline --decorate --graph --all
echo "P2 GIT DEMO READY: $demo_dir"
