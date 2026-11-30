USE student_course;

INSERT INTO teaching_class
(class_code, course_id, term_id, host_school_id, capacity, allow_external, external_capacity)
SELECT 'MATH101-2025-01', c.course_id, t.term_id, s.school_id, 60, FALSE, 0
FROM course c, academic_term t, school s
WHERE c.course_code='MATH101' AND t.term_code='2025-FALL' AND s.school_code='YNU';

INSERT INTO enrollment (student_id, class_id, course_id, term_id, status, final_score, passed)
SELECT '20260001', tc.class_id, tc.course_id, tc.term_id, 'COMPLETED', 78, TRUE
FROM teaching_class tc WHERE tc.class_code='MATH101-2025-01';

INSERT INTO enrollment (student_id, class_id, course_id, term_id)
SELECT '20260002', tc.class_id, tc.course_id, tc.term_id
FROM teaching_class tc WHERE tc.class_code='MATH101-2026-01';

INSERT INTO enrollment (student_id, class_id, course_id, term_id)
SELECT 'KUST0001', tc.class_id, tc.course_id, tc.term_id
FROM teaching_class tc WHERE tc.class_code='MATH101-2026-01';
