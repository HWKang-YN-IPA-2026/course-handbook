# 第04次课SQL操作映射

| 业务问题 | SQL能力 | 正式脚本 | 证据 |
|---|---|---|---|
| 哪些教学班开放 | SELECT、WHERE | `03_basic_queries.sql` | 两行开放班级 |
| 容量顺序如何 | ORDER BY | `03_basic_queries.sql` | 40、35 |
| 每门课有几个教学班 | COUNT、GROUP BY | `03_basic_queries.sql` | MATH101为2 |
| 能否新增一条选课 | INSERT | `04_insert_constraints.sql` | 事务内计数2 |
| 重复选课会怎样 | UNIQUE | `04_insert_constraints.sql` | 预期错误 |
| 如何安全修改配额 | SELECT、UPDATE、ROLLBACK | `05_update_delete_safety.sql` | 影响1行并恢复 |
| 如何验证无WHERE风险 | UPDATE、ROLLBACK | `05_update_delete_safety.sql` | 两行临时变化后恢复 |
