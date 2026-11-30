-- Q1：只读取课堂需要的列，不使用SELECT *。
SELECT class_id, class_name, teacher_name, schedule_text, capacity, status
FROM teaching_class
ORDER BY class_id;

-- Q2：按明确条件过滤开放且容量不小于2的教学班。
SELECT class_id, class_name, capacity
FROM teaching_class
WHERE status = 'OPEN' AND capacity >= 2
ORDER BY capacity DESC, class_id ASC;

-- Q3：查询S001的选课记录。本课先使用标识符；多表连接在第05次课完成。
SELECT student_id, class_id, course_id, term_id, enrolled_at
FROM enrollment
WHERE student_id = 'S001';
