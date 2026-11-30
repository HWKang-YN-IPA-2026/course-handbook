USE student_course;

INSERT INTO school (school_code, school_name) VALUES
('YNU', '云南大学'),
('KUST', '昆明理工大学');

INSERT INTO academic_term (term_code, term_name) VALUES
('2025-FALL', '2025至2026学年秋季学期'),
('2026-FALL', '2026至2027学年秋季学期');

INSERT INTO student (student_id, student_name, school_id) VALUES
('20260001', '王小明', (SELECT school_id FROM school WHERE school_code='YNU')),
('20260002', '李小红', (SELECT school_id FROM school WHERE school_code='YNU')),
('KUST0001', '周同学', (SELECT school_id FROM school WHERE school_code='KUST'));

INSERT INTO course (course_code, course_name, credits, retake_policy) VALUES
('MATH101', '高等数学', 5.0, 'FORBID_AFTER_PASS'),
('AI201', '人工智能导论', 2.0, 'ALLOW_IMPROVEMENT');

INSERT INTO teaching_class
(class_code, course_id, term_id, host_school_id, capacity, allow_external, external_capacity)
SELECT 'MATH101-2026-01', c.course_id, t.term_id, s.school_id, 60, TRUE, 10
FROM course c, academic_term t, school s
WHERE c.course_code='MATH101' AND t.term_code='2026-FALL' AND s.school_code='YNU';

INSERT INTO teaching_class
(class_code, course_id, term_id, host_school_id, capacity, allow_external, external_capacity)
SELECT 'MATH101-2026-02', c.course_id, t.term_id, s.school_id, 60, FALSE, 0
FROM course c, academic_term t, school s
WHERE c.course_code='MATH101' AND t.term_code='2026-FALL' AND s.school_code='YNU';

INSERT INTO course_sharing (host_school_id, partner_school_id, course_id, term_id, quota)
SELECT host.school_id, partner.school_id, c.course_id, t.term_id, 5
FROM school host, school partner, course c, academic_term t
WHERE host.school_code='YNU' AND partner.school_code='KUST'
  AND c.course_code='MATH101' AND t.term_code='2026-FALL';
