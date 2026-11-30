-- 小数据量时优化器仍可能选择Seq Scan；目标是比较访问路径与代价。
DROP INDEX IF EXISTS idx_enrollment_class;
ANALYZE enrollment;
EXPLAIN (COSTS ON) SELECT COUNT(*) FROM enrollment WHERE class_id='MATH101-01';

CREATE INDEX idx_enrollment_class ON enrollment(class_id);
CREATE INDEX idx_student_school ON student(school_id);
CREATE INDEX idx_course_host_school ON course(host_school_id);
CREATE INDEX idx_course_sharing_lookup
  ON course_sharing(partner_school_id,course_id,term_id,valid_from,valid_to);
ANALYZE enrollment;
EXPLAIN (COSTS ON) SELECT COUNT(*) FROM enrollment WHERE class_id='MATH101-01';

BEGIN;
SET LOCAL enable_seqscan=off;
EXPLAIN (COSTS ON) SELECT COUNT(*) FROM enrollment WHERE class_id='MATH101-01';
ROLLBACK;
