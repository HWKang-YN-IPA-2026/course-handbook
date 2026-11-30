#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-05-vue-v0.4"

echo '[FAILURE] lesson 21 controlled failure'
work=$(mktemp -d /tmp/p45-l21.XXXX); trap 'rm -rf "$work"' EXIT; cp -R "$project/." "$work/"
sed -i.bak 's/error?.response?.data?.message||//' "$work/src/api.js"; rm "$work/src/api.js.bak"
if (cd "$work" && npm test >/tmp/p45-l21.log 2>&1); then echo UNEXPECTED; exit 1; fi
grep -E -m1 'failed|AssertionError' /tmp/p45-l21.log
(cd "$project" && npm test && npm run build)
echo 'LESSON21 FAILURE-RECOVERY PASS'
