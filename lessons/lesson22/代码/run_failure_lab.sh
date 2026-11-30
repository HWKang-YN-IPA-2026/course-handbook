#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-05-vue-v1.0"

echo '[FAILURE] lesson 22 controlled failure'
work=$(mktemp -d /tmp/p45-l22.XXXX); trap 'rm -rf "$work"' EXIT; cp -R "$project/." "$work/"
sed -i.bak 's/:disabled="busy"/:data-busy="busy"/g' "$work/src/views/EnrollmentsView.vue"; rm "$work/src/views/EnrollmentsView.vue.bak"
if (cd "$work" && npm test >/tmp/p45-l22.log 2>&1); then echo UNEXPECTED; exit 1; fi
grep -E -m1 'failed|AssertionError' /tmp/p45-l22.log
(cd "$project" && npm test && npm run build)
echo 'LESSON22 FAILURE-RECOVERY PASS'
