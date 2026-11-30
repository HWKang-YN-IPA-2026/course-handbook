-- Q1：教学班总人数、外校容量与剩余总名额。
SELECT tc.class_id, c.course_name, tc.capacity, tc.external_capacity,
       COUNT(e.enrollment_id) AS enrolled_count,
       tc.capacity - COUNT(e.enrollment_id) AS remaining_total
FROM teaching_class tc
JOIN course c ON c.course_id = tc.course_id
LEFT JOIN enrollment e ON e.class_id = tc.class_id
GROUP BY tc.class_id, c.course_name, tc.capacity, tc.external_capacity
ORDER BY tc.class_id;

-- Q2：在2026-09-15判断三个候选人的共享资格。
-- 外校已选人数只统计候选人所属合作学校，不能把本校生计入。
WITH candidate(student_id) AS (VALUES ('E001'), ('E002'), ('X001')),
eligibility AS (
    SELECT cand.student_id, s.school_id, tc.class_id, c.host_school_id,
           cs.sharing_id IS NOT NULL AS has_active_agreement,
           COUNT(e.enrollment_id) AS total_enrolled,
           COUNT(e.enrollment_id) FILTER (
               WHERE enrolled.school_id = s.school_id
                 AND enrolled.school_id <> c.host_school_id
           ) AS partner_external_enrolled,
           LEAST(tc.external_capacity, COALESCE(cs.quota, 0)) AS effective_external_quota,
           s.status = 'ACTIVE' AND tc.status = 'OPEN'
           AND COUNT(e.enrollment_id) < tc.capacity
           AND (s.school_id = c.host_school_id OR (
               cs.sharing_id IS NOT NULL
               AND COUNT(e.enrollment_id) FILTER (
                   WHERE enrolled.school_id = s.school_id
                     AND enrolled.school_id <> c.host_school_id
               ) < LEAST(tc.external_capacity, cs.quota)
           )) AS may_enroll
    FROM candidate cand
    JOIN student s ON s.student_id = cand.student_id
    JOIN teaching_class tc ON tc.class_id = 'MATH101-01'
    JOIN course c ON c.course_id = tc.course_id
    LEFT JOIN course_sharing cs ON cs.course_id = c.course_id
     AND cs.host_school_id = c.host_school_id
     AND cs.partner_school_id = s.school_id AND cs.term_id = tc.term_id
     AND DATE '2026-09-15' BETWEEN cs.valid_from AND cs.valid_to
    LEFT JOIN enrollment e ON e.class_id = tc.class_id
    LEFT JOIN student enrolled ON enrolled.student_id = e.student_id
    GROUP BY cand.student_id, s.school_id, s.status, tc.class_id, tc.status,
             tc.capacity, tc.external_capacity, c.host_school_id, cs.sharing_id, cs.quota
)
SELECT * FROM eligibility ORDER BY student_id;
