#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-05-vue-v0.2"

echo '[FAILURE] lesson 20 controlled failure'
work=$(mktemp -d /tmp/p45-l20.XXXX); trap 'rm -rf "$work"' EXIT; cp -R "$project/." "$work/"
sed -i.bak "s/{path:'\/courses',component:CoursesView},//" "$work/src/routes.js"; rm "$work/src/routes.js.bak"
if (cd "$work" && npm test >/tmp/p45-l20.log 2>&1); then echo UNEXPECTED; exit 1; fi
grep -E -m1 'failed|AssertionError' /tmp/p45-l20.log
(cd "$project" && npm test && npm run build)
echo 'LESSON20 FAILURE-RECOVERY PASS'
