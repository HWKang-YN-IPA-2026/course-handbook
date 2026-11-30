-- 外校学生的有效配额：min(教学班外校容量, 协议配额)。
SELECT s.student_id,
       tc.class_id,
       LEAST(tc.external_capacity, cs.quota) AS effective_external_quota,
       COUNT(e.enrollment_id) AS external_enrolled
FROM student s
JOIN teaching_class tc ON tc.class_id = 'MATH101-01'
JOIN course c ON c.course_id = tc.course_id
JOIN course_sharing cs
  ON cs.course_id = c.course_id
 AND cs.host_school_id = c.host_school_id
 AND cs.partner_school_id = s.school_id
 AND cs.term_id = tc.term_id
LEFT JOIN enrollment e ON e.class_id = tc.class_id
LEFT JOIN student enrolled_student
  ON enrolled_student.student_id = e.student_id
 AND enrolled_student.school_id <> c.host_school_id
WHERE s.student_id = 'E001'
  AND DATE '2026-09-15' BETWEEN cs.valid_from AND cs.valid_to
GROUP BY s.student_id, tc.class_id, tc.external_capacity, cs.quota;

-- 学生课堂任务：分别构造无协议、过期协议、外校配额已满的数据并记录结果。

