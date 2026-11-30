USE student_course;

SELECT DISTINCT e.student_id, st.student_name, c.course_code,
       e.final_score, c.retake_policy
FROM enrollment e
JOIN student st ON st.student_id=e.student_id
JOIN course c ON c.course_id=e.course_id
WHERE e.passed=TRUE
  AND c.retake_policy='FORBID_AFTER_PASS';

SELECT e.student_id, st.student_name, c.course_code,
       t.term_code, tc.class_code
FROM enrollment e
JOIN student st ON st.student_id=e.student_id
JOIN course c ON c.course_id=e.course_id
JOIN academic_term t ON t.term_id=e.term_id
JOIN teaching_class tc ON tc.class_id=e.class_id
WHERE c.course_code='MATH101' AND t.term_code='2026-FALL';

-- 同一学生同一学期改选同课程的另一个教学班，会被唯一约束拒绝。
