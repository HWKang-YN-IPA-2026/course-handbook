#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$(dirname "$0")/../../lesson07-maven-handover/代码/practice-02-maven" && pwd)"; lab="${1:-/private/tmp/practice2-pr-review}"
rm -rf "$lab"; mkdir -p "$lab"; cp -R "$src"/. "$lab"/; rm -rf "$lab/target"
git -C "$lab" init -q; git -C "$lab" config user.name 'Teacher Demo'; git -C "$lab" config user.email teacher-demo@example.invalid; git -C "$lab" add .; git -C "$lab" commit -qm 'build: P2-v0.2 baseline'
git -C "$lab" switch -qc docs/build-command; printf '\n## Release check\nRun `mvn test`.\n' >> "$lab/README.md"; git -C "$lab" add README.md; git -C "$lab" commit -qm 'docs: add release check'
echo '--- PR DIFF ---'; git -C "$lab" diff --stat master...HEAD
echo 'REVIEW FINDING: mvn test does not prove that a release JAR can be packaged'
sed -i.bak 's/`mvn test`/`mvn clean test package`/' "$lab/README.md"; rm "$lab/README.md.bak"; git -C "$lab" commit -qam 'docs: require package verification after review'
(cd "$lab" && mvn -q clean test package)
echo 'L09-AC-01 PASS: review finding received, repaired and reverified'
