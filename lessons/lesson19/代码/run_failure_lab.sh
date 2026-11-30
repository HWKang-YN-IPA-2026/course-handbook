#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-05-vue-v0.1"

echo '[FAILURE] lesson 19 controlled failure'
work=$(mktemp -d /tmp/p45-l19.XXXX); trap 'rm -rf "$work"' EXIT; cp -R "$project/." "$work/"
sed -i.bak 's#return /.*\.test(no)#return /.*/.test(no)#' "$work/src/login.js"; rm "$work/src/login.js.bak"
if (cd "$work" && npm test >/tmp/p45-l19.log 2>&1); then echo UNEXPECTED; exit 1; fi
grep -E -m1 'failed|AssertionError' /tmp/p45-l19.log
(cd "$project" && npm test)
echo 'LESSON19 FAILURE-RECOVERY PASS'
