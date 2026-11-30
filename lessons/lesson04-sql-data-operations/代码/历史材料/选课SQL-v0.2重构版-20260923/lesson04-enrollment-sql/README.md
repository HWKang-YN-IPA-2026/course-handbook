# 第04次课教师演示：选课系统SQL数据操作

本目录以第03次课的选课系统v0.2模型为基线，使用PostgreSQL演示基本查询、写入、修改、删除、排序、聚合、事务回滚和约束失败。第04次课不新增业务实体，也不改变系统业务版本。

## 环境

```text
PostgreSQL
数据库：course_demo（或传给验证脚本的其他专用数据库）
```

## 课堂顺序

| 顺序 | 文件 | 用途 |
| --- | --- | --- |
| 1 | `00_schema.sql` | 从空库建立v0.2结构 |
| 2 | `01_seed.sql` | 准备三名学生、两门课程和三个教学班 |
| 3 | `02_select.sql` | 字段选择、WHERE和ORDER BY |
| 4 | `03_insert.sql` | 正常登记选课并复查 |
| 5 | `04_update.sql` | 先查、定向修改、再查 |
| 6 | `05_delete_rollback.sql` | 在事务中删除并回滚 |
| 7 | `06_sort_aggregate.sql` | 排序、COUNT、GROUP BY和HAVING |
| 8 | `07_risk_no_where.sql` | 在事务中观察无WHERE更新并回滚 |
| 9 | `08_negative_duplicate.sql` | 组合唯一约束失败 |
| 10 | `09_negative_fk.sql` | 外键失败 |

`08`和`09`是预期失败脚本，应单独运行；数据库报错和非零退出码是正确结果。

## 一键验证

```bash
bash verify_postgres.sh
```

也可以指定另一个专用数据库：

```bash
bash verify_postgres.sh lesson04_demo
```

预期看到：

```text
PASS AC-401 insert and verify
PASS AC-402 targeted update
PASS AC-403 delete rollback
PASS AC-404 unsafe update rolled back
PASS AC-405 SQLSTATE 23505
PASS AC-406 SQLSTATE 23503
PostgreSQL第04次课实验验证完成
```

## 边界

- 本课使用单表查询和按标识符统计；让零选课教学班也出现在统计结果中的`LEFT JOIN`放到第05次课。
- 满班、关闭班和学生状态仍需应用服务判断，本课不声称普通数据库约束可以独立完成这些业务规则。
- `07_risk_no_where.sql`只能在专用演示数据库运行；脚本通过事务回滚恢复数据。
