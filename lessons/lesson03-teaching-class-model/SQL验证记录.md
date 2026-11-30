# 第03次课SQL验证记录

## PostgreSQL原始脚本验证（2026-09-21）

- 数据库：PostgreSQL 10.15，隔离临时实例，专用数据库`course_demo`。
- 执行入口：`代码/iteration-02-class-term/verify_postgres.sh`。
- 00—03：旧模型反例、Schema、Seed和正常查询通过。
- AC-001：正常记录数为1。
- AC-004、AC-005：返回SQLSTATE 23505，组合唯一约束生效。
- AC-006：返回SQLSTATE 23503，复合外键生效。
- `07_query_plan.sql`成功；两条查询分别使用`idx_teaching_class_course_term`和`idx_enrollment_class`。
- 验证完成后临时PostgreSQL服务已正常关闭。

当前电脑使用MATLAB附带的PostgreSQL 10.15。工具目录已加入`~/.zshrc`，LaunchAgent `com.openai.lesson03-postgresql`已在`localhost:5432`持续运行，`course_demo`可连接；常驻服务上的最终脚本验证已通过。

## SQLite等价语义验证（2026-09-13）

- 正式方言：PostgreSQL
- 本机可用验证环境：SQLite等价约束语义
- 验证脚本：`.build-v1.1.0/validate_sql.py`

## 结果

```text
PASS schema and seed
PASS normal count = 1
PASS same class duplicate: UNIQUE constraint failed
PASS cross class duplicate: UNIQUE constraint failed
PASS composite foreign key: FOREIGN KEY constraint failed
```

## 结论边界

本次验证证明表依赖、种子数据、组合唯一约束和复合外键的核心语义一致。SQLite验证不能代替PostgreSQL方言验证，尤其不能验证`GENERATED ALWAYS AS IDENTITY`和PostgreSQL执行计划。教师课前应在实际PostgreSQL数据库按README顺序再次运行。
