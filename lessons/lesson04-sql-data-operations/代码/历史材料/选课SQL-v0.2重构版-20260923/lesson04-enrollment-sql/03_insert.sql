-- AC-401：为S002登记一条正常选课记录。
INSERT INTO enrollment(student_id, class_id, course_id, term_id)
VALUES ('S002', 'MATH101-02', 'MATH101', '2026-FALL')
RETURNING enrollment_id, student_id, class_id, course_id, term_id;

-- 写入后立即按业务键复查。
SELECT student_id, class_id, course_id, term_id
FROM enrollment
WHERE student_id = 'S002'
  AND course_id = 'MATH101'
  AND term_id = '2026-FALL';
