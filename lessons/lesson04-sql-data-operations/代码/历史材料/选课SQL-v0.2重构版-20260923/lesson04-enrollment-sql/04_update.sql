-- AC-402：先确认目标行。
SELECT class_id, capacity
FROM teaching_class
WHERE class_id = 'MATH101-01';

-- 只修改一个明确教学班，并返回实际修改结果。
UPDATE teaching_class
SET capacity = 3
WHERE class_id = 'MATH101-01'
RETURNING class_id, capacity;

-- 再次查询，证明最终值为3。
SELECT class_id, capacity
FROM teaching_class
WHERE class_id = 'MATH101-01';
