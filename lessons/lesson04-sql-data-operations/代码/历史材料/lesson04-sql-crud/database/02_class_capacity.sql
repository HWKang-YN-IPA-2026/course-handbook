USE student_course;

SELECT tc.class_code, c.course_name, tc.capacity,
       COUNT(e.enrollment_id) AS enrolled_count,
       tc.capacity - COUNT(e.enrollment_id) AS remaining_capacity,
       SUM(CASE WHEN st.school_id <> tc.host_school_id THEN 1 ELSE 0 END) AS external_count,
       tc.external_capacity
FROM teaching_class tc
JOIN course c ON c.course_id=tc.course_id
LEFT JOIN enrollment e ON e.class_id=tc.class_id AND e.status='ENROLLED'
LEFT JOIN student st ON st.student_id=e.student_id
WHERE tc.term_id=(SELECT term_id FROM academic_term WHERE term_code='2026-FALL')
GROUP BY tc.class_id, tc.class_code, c.course_name, tc.capacity, tc.external_capacity
ORDER BY tc.class_code;

SELECT tc.class_code, c.course_name
FROM teaching_class tc
JOIN course c ON c.course_id=tc.course_id
WHERE tc.term_id=(SELECT term_id FROM academic_term WHERE term_code='2026-FALL')
  AND NOT EXISTS (
      SELECT 1 FROM enrollment e
      WHERE e.class_id=tc.class_id AND e.status='ENROLLED'
  );
