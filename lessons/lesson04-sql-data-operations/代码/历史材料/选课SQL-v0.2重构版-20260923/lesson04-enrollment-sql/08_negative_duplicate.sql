-- AC-405：S001已选MATH101-01，再选同课程同学期的02班，应返回SQLSTATE 23505。
INSERT INTO enrollment(student_id, class_id, course_id, term_id)
VALUES ('S001', 'MATH101-02', 'MATH101', '2026-FALL');
