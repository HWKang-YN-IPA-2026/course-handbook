# 跨校共享选课数据模型

```mermaid
erDiagram
    SCHOOL ||--o{ STUDENT : owns
    SCHOOL ||--o{ TEACHING_CLASS : hosts
    COURSE ||--o{ TEACHING_CLASS : opens_as
    ACADEMIC_TERM ||--o{ TEACHING_CLASS : schedules
    SCHOOL ||--o{ COURSE_SHARING : provides_or_joins
    COURSE ||--o{ COURSE_SHARING : shared_course
    ACADEMIC_TERM ||--o{ COURSE_SHARING : valid_in
    STUDENT ||--o{ ENROLLMENT : submits
    TEACHING_CLASS ||--o{ ENROLLMENT : receives
```

## 核心规则

1. 学生属于一所学校；是否外校学生取决于学生学校和教学班开课学校是否相同。
2. 学生选择教学班，但重复选课按照“学生＋课程＋学期”判断。
3. 外校学生需要共享协议、教学班开放、总容量、外校容量同时满足。
4. 课程记录重修政策，选课记录保存成绩和是否通过。
5. 同一学期同一课程只允许一条有效选课记录。

## 设计取舍

`enrollment`保存`class_id`的同时保存`course_id`和`term_id`。这两个字段可以从教学班推导，存在冗余，但它们让数据库能够直接建立同学期防重复的唯一约束。复合外键保证冗余值不会与教学班矛盾。
