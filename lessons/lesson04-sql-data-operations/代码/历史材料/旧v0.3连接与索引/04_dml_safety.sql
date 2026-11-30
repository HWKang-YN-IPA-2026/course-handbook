-- 安全UPDATE：先按协议唯一键确认目标行，再在事务中修改并回滚。
SELECT sharing_id, course_id, partner_school_id, term_id, quota
FROM course_sharing
WHERE course_id='MATH101' AND partner_school_id='PARTNER' AND term_id='2026-FALL';

BEGIN;
UPDATE course_sharing SET quota=4
WHERE course_id='MATH101' AND partner_school_id='PARTNER' AND term_id='2026-FALL'
RETURNING sharing_id, quota;
ROLLBACK;

-- 危险演示：故意遗漏WHERE，只观察后回滚。
BEGIN;
UPDATE course_sharing SET quota=quota+10;
SELECT sharing_id, quota FROM course_sharing ORDER BY sharing_id;
ROLLBACK;

-- 资格查询筛选成功后写入；第05次课再封装到JDBC事务并处理并发。
BEGIN;
WITH candidate AS (
  SELECT s.student_id, tc.class_id, tc.course_id, tc.term_id
  FROM student s
  JOIN teaching_class tc ON tc.class_id='MATH101-01'
  JOIN course c ON c.course_id=tc.course_id
  JOIN course_sharing cs ON cs.course_id=c.course_id
   AND cs.host_school_id=c.host_school_id AND cs.partner_school_id=s.school_id
   AND cs.term_id=tc.term_id AND DATE '2026-09-15' BETWEEN cs.valid_from AND cs.valid_to
  LEFT JOIN enrollment e ON e.class_id=tc.class_id
  LEFT JOIN student enrolled ON enrolled.student_id=e.student_id
  WHERE s.student_id='E001' AND s.status='ACTIVE' AND tc.status='OPEN'
  GROUP BY s.student_id,s.school_id,tc.class_id,tc.course_id,tc.term_id,
           tc.capacity,tc.external_capacity,cs.quota
  HAVING COUNT(e.enrollment_id)<tc.capacity
     AND COUNT(e.enrollment_id) FILTER (WHERE enrolled.school_id=s.school_id)
         < LEAST(tc.external_capacity,cs.quota)
)
INSERT INTO enrollment(student_id,class_id,course_id,term_id)
SELECT student_id,class_id,course_id,term_id FROM candidate
RETURNING enrollment_id,student_id,class_id;
ROLLBACK;
