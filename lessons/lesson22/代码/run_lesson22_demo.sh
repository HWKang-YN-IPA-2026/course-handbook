#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
project="$here/practice-05-vue-v1.0"
for command_name in node npm; do command -v "$command_name" >/dev/null || { echo "MISSING: $command_name"; exit 1; }; done
cd "$project"
npm ci
npm test
npm run build
echo 'LESSON22 DEMO PASS (P5-AC-16至20)'
