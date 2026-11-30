# 第04次课正式代码：在选课系统 v0.3 上进行SQL数据操作

本目录落实教学周历第4次课：SELECT、INSERT、UPDATE、DELETE、排序、聚合，以及无条件更新和删除的风险检查。v0.3是固定操作基线，本课不以“学会新SQL语句”为理由升级业务版本。

## 环境

```bash
psql --version
pg_isready
createdb lesson04_demo
```

## 一次验证

```bash
cd 课程方案/第04次课/代码/iteration-03-sharing
bash verify_postgres.sh lesson04_demo
```

脚本可以对同一专用演示库重复执行。不要对保存真实数据的数据库运行。

## 文件与课堂动作

| 文件 | 课堂内容 |
|---|---|
| `00a_reset_extensions.sql`、`00_v02_schema.sql`、`00b_reset_school.sql` | 恢复可重复执行入口 |
| `00_v02_seed.sql`、`01_sharing_migration.sql`、`02_sharing_seed.sql` | 建立v0.3固定基线 |
| `03_basic_queries.sql` | SELECT、WHERE、ORDER BY、聚合、GROUP BY |
| `04_insert_constraints.sql` | INSERT、回滚、唯一约束错误 |
| `05_update_delete_safety.sql` | 先查后改、定向DELETE、无WHERE风险、ROLLBACK |
| `06_acceptance_checks.sql` | AC-301至AC-306自动复核 |

## 课程边界

- 第04次课以单表查询和基本数据操作为主。
- 多表连接、PreparedStatement和JDBC进入第05次课。
- 旧连接查询、索引和EXPLAIN示例保存在`代码/历史材料/旧v0.3连接与索引/`，不进入本课正式演示。
- 第04次课结尾仅推导v0.4升级依据：历史成绩、重修策略和并发一致性在第05次课实现。
