#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$(dirname "$0")/../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"
lab="${1:-/private/tmp/practice2-config-audit}"
rm -rf "$lab"; mkdir -p "$lab"; cp -R "$src"/. "$lab"/; rm -rf "$lab/target"
git -C "$lab" init -q; git -C "$lab" config user.name 'Teacher Demo'; git -C "$lab" config user.email teacher-demo@example.invalid
git -C "$lab" add .; git -C "$lab" commit -qm 'build: establish P2-v0.1 baseline'
mkdir -p "$lab/target"; printf 'generated\n' > "$lab/target/demo.txt"
printf 'token=demo-only\n' > "$lab/config.properties"
printf '\n.idea/\ntarget/\nconfig.properties\n.DS_Store\n' >> "$lab/.gitignore"
echo '--- IGNORED UNTRACKED FILES ---'; git -C "$lab" status --short --ignored | grep -E 'target/|config.properties'
# Demonstrate that adding an ignore rule does not untrack a file already committed.
git -C "$lab" add -f target/demo.txt; git -C "$lab" commit -qm 'demo: accidentally track generated output'
echo '--- TRACKED FILE REMAINS TRACKED ---'; git -C "$lab" ls-files target/demo.txt
git -C "$lab" rm --cached -q target/demo.txt
echo '--- INDEX REPAIR ---'; git -C "$lab" status --short | grep 'target/demo.txt'
echo 'L08-AC-01 PASS: configuration items and forbidden files distinguished'
