-- AC-406：不存在的学生不能产生选课记录，应返回SQLSTATE 23503。
INSERT INTO enrollment(student_id, class_id, course_id, term_id)
VALUES ('S999', 'MATH101-02', 'MATH101', '2026-FALL');
