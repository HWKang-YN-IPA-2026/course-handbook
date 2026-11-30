-- 第2次课只建立数据库并记录领域词汇，不提前给出完整表结构。
CREATE DATABASE IF NOT EXISTS student_course
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_0900_ai_ci;

-- 第3次课将根据需求建立以下实体对应的数据表：
-- school, student, academic_term, course, teaching_class,
-- course_sharing, enrollment
