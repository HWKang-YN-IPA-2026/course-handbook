# 历史扩展示例：不得作为第03次课主演示

> 本目录提前包含学校、校际共享和重修策略，已经超出选课系统v0.2范围。第03次课正式演示统一使用`../iteration-02-class-term/`。本目录保留用于查阅和后续迁移，不在第03次课打开，以免提前泄露v0.3、v0.4需求。

# 复杂选课数据模型

模型包含学校、学生、学期、课程、教学班、跨校共享协议和选课记录。

## 执行顺序

```text
database/01_schema.sql
database/02_seed.sql
database/03_model_checks.sql
```

## 关键设计

- `course`表示稳定的课程目录，`teaching_class`表示某学期的具体开课；
- 一个课程可以在同一学期开设多个教学班；
- `course_sharing`表示特定课程、学期和合作学校的共享名额；
- `enrollment`冗余保存`course_id`与`term_id`，通过复合外键保证它们与教学班一致；
- `UNIQUE(student_id, course_id, term_id)`禁止同一学期跨教学班重复选同一课程；
- 历史及格后能否再选属于跨记录业务规则，需要应用服务结合`retake_policy`判断。

脚本会重建本地`student_course`数据库，不应用于真实数据。
