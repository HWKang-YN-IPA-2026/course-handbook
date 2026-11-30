# 选课系统数据模型v0.2（教师示例）

## v0.1问题

```text
Student 1 ── 0..* Enrollment 0..* ── 1 Course
```

Course同时保存课程名称、教师、上课时间和容量，导致同一课程的多个教学班无法拥有独立身份。

## v0.2领域关系

```text
Course       1 ── 0..* TeachingClass
AcademicTerm 1 ── 0..* TeachingClass
Student      1 ── 0..* Enrollment
TeachingClass 1 ── 0..* Enrollment
```

## 关系模式

```text
student(student_id PK, student_name, status)
course(course_id PK, course_name)
academic_term(term_id PK, term_name, start_date, end_date)
teaching_class(class_id PK, course_id FK, term_id FK, class_name,
               teacher_name, schedule_text, capacity, status,
               UNIQUE(class_id, course_id, term_id))
enrollment(enrollment_id PK, student_id FK, class_id,
           course_id, term_id, enrolled_at,
           FK(class_id, course_id, term_id),
           UNIQUE(student_id, course_id, term_id))
```

## 受控冗余

`enrollment`保存`course_id`和`term_id`，目的是让数据库直接表达同课程同学期唯一。复合外键保证这两个冗余字段与`teaching_class`保持一致。

## 索引说明

- 主键与唯一约束用于身份或业务完整性。
- `teaching_class(course_id, term_id)`用于按课程和学期查班。
- `enrollment(class_id)`用于按教学班统计选课。
- 索引提高读取速度，但增加写入和存储成本。
