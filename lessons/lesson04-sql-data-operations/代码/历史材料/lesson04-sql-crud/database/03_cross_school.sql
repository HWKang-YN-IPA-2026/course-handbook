USE student_course;

SELECT tc.class_code, c.course_name,
       host.school_name AS host_school,
       partner.school_name AS partner_school,
       tc.allow_external, tc.external_capacity, cs.quota,
       LEAST(tc.external_capacity, cs.quota) AS effective_external_quota
FROM teaching_class tc
JOIN course c ON c.course_id=tc.course_id
JOIN school host ON host.school_id=tc.host_school_id
JOIN course_sharing cs
  ON cs.host_school_id=tc.host_school_id
 AND cs.course_id=tc.course_id
 AND cs.term_id=tc.term_id
JOIN school partner ON partner.school_id=cs.partner_school_id
WHERE tc.term_id=(SELECT term_id FROM academic_term WHERE term_code='2026-FALL')
  AND tc.allow_external=TRUE;

SELECT tc.class_code, c.course_name, partner.school_name
FROM teaching_class tc
JOIN course c ON c.course_id=tc.course_id
JOIN course_sharing cs ON cs.course_id=tc.course_id AND cs.term_id=tc.term_id
JOIN school partner ON partner.school_id=cs.partner_school_id
WHERE tc.allow_external=FALSE;
