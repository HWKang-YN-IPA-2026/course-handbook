#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/practice-02-maven"
mvn -q clean test package
jar tf target/practice-02-collaboration-0.1.0.jar | sed -n '1,20p'
echo 'JAR INSPECTION PASS'
