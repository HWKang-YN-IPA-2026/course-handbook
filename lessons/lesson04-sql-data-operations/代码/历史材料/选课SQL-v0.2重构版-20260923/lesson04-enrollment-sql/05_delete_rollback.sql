-- AC-403：在事务中删除S002的选课，再回滚。
BEGIN;

SELECT enrollment_id, student_id, class_id
FROM enrollment
WHERE student_id = 'S002' AND class_id = 'MATH101-02';

DELETE FROM enrollment
WHERE student_id = 'S002' AND class_id = 'MATH101-02'
RETURNING enrollment_id, student_id, class_id;

SELECT COUNT(*) AS count_inside_transaction
FROM enrollment
WHERE student_id = 'S002' AND class_id = 'MATH101-02';

ROLLBACK;

SELECT COUNT(*) AS count_after_rollback
FROM enrollment
WHERE student_id = 'S002' AND class_id = 'MATH101-02';
