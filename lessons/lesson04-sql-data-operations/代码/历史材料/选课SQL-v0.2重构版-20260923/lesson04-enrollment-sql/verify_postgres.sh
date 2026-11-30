#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
db=${1:-course_demo}
command -v psql >/dev/null || { echo '需要psql' >&2; exit 2; }

run() { psql -X -v ON_ERROR_STOP=1 -d "$db" -f "$1"; }
scalar() { psql -X -At -v ON_ERROR_STOP=1 -d "$db" -c "$1"; }
expect_error() {
  local file=$1 state=$2 label=$3 output
  if output=$(psql -X -v ON_ERROR_STOP=1 -v VERBOSITY=verbose -d "$db" -f "$file" 2>&1); then
    echo "FAIL $label: 意外成功" >&2; exit 1
  fi
  [[ "$output" == *"$state"* ]] || { echo "FAIL $label: 未得到SQLSTATE $state" >&2; echo "$output" >&2; exit 1; }
  echo "PASS $label SQLSTATE $state"
}

run 00_schema.sql >/dev/null
run 01_seed.sql >/dev/null
run 02_select.sql >/dev/null
run 03_insert.sql >/dev/null
[[ "$(scalar "SELECT COUNT(*) FROM enrollment WHERE student_id='S002' AND class_id='MATH101-02';")" == 1 ]]
echo 'PASS AC-401 insert and verify'

run 04_update.sql >/dev/null
[[ "$(scalar "SELECT capacity FROM teaching_class WHERE class_id='MATH101-01';")" == 3 ]]
echo 'PASS AC-402 targeted update'

run 05_delete_rollback.sql >/dev/null
[[ "$(scalar "SELECT COUNT(*) FROM enrollment WHERE student_id='S002' AND class_id='MATH101-02';")" == 1 ]]
echo 'PASS AC-403 delete rollback'

run 06_sort_aggregate.sql >/dev/null
before=$(scalar "SELECT string_agg(class_id||':'||capacity, ',' ORDER BY class_id) FROM teaching_class;")
run 07_risk_no_where.sql >/dev/null
after=$(scalar "SELECT string_agg(class_id||':'||capacity, ',' ORDER BY class_id) FROM teaching_class;")
[[ "$before" == "$after" ]]
echo 'PASS AC-404 unsafe update rolled back'

expect_error 08_negative_duplicate.sql 23505 AC-405
expect_error 09_negative_fk.sql 23503 AC-406
echo 'PostgreSQL第04次课实验验证完成'
