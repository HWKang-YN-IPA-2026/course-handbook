# v0.3共享资格查询映射

| 业务问题 | 数据来源 | 条件或粒度 | 证据 |
|---|---|---|---|
| 学生是否外校 | Student、Course | `student.school_id <> course.host_school_id` | 不保存冗余布尔值 |
| 协议是否有效 | CourseSharing | 课程、合作学校、学期、指定日期 | E001有记录，X001无有效记录 |
| 总名额是否可用 | TeachingClass、Enrollment | 按`class_id`统计全部选课 | `total_enrolled < capacity` |
| 外校名额是否可用 | CourseSharing、TeachingClass、Student、Enrollment | 按候选合作学校统计外校人数 | `< LEAST(external_capacity,quota)` |
| 零选课班是否出现 | TeachingClass LEFT JOIN Enrollment | 教学班为左表 | MATH101-02计数为0 |
| 索引是否对应访问方式 | EXPLAIN与索引定义 | `class_id`、学校及协议查找列 | 保存计划并解释 |
