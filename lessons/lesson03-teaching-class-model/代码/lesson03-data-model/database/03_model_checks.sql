USE student_course;

SELECT c.course_code, c.course_name, tc.class_code, t.term_code,
       s.school_code AS host_school, tc.capacity,
       tc.allow_external, tc.external_capacity
FROM teaching_class tc
JOIN course c ON c.course_id=tc.course_id
JOIN academic_term t ON t.term_id=tc.term_id
JOIN school s ON s.school_id=tc.host_school_id
ORDER BY c.course_code, tc.class_code;

SELECT host.school_code AS host_school, partner.school_code AS partner_school,
       c.course_code, t.term_code, cs.quota
FROM course_sharing cs
JOIN school host ON host.school_id=cs.host_school_id
JOIN school partner ON partner.school_id=cs.partner_school_id
JOIN course c ON c.course_id=cs.course_id
JOIN academic_term t ON t.term_id=cs.term_id;

-- 设计验证：先向MATH101-2026-01插入一条记录，再尝试把同一学生插入02班。
-- 第二次插入应因(student_id, course_id, term_id)唯一约束失败。
