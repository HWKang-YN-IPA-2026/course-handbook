-- AC-404：故意演示遗漏WHERE的影响，但必须在事务中回滚。
BEGIN;

UPDATE teaching_class SET capacity = capacity + 10;

SELECT class_id, capacity AS capacity_inside_transaction
FROM teaching_class
ORDER BY class_id;

ROLLBACK;

SELECT class_id, capacity AS capacity_after_rollback
FROM teaching_class
ORDER BY class_id;
