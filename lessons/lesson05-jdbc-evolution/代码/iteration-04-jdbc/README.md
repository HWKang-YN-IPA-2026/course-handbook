# 选课系统 v0.4：JDBC、事务与并发

本目录是第05次课的唯一正式可运行制品。它从第04次课 PostgreSQL v0.3 迁移，不复制另一套数据模型。

## 环境

- macOS 或 Linux
- PostgreSQL 10+；本机已在 PostgreSQL 10.15 验证
- JDK 17+
- Maven 3.9+
- `psql` 已在 `PATH`

## 一次性运行

```bash
pg_isready -h localhost -p 5432
createdb -h localhost lesson05_demo
./run_checks.sh lesson05_demo
```

预期末行：`ALL LESSON-05 CHECKS PASSED`。

本机 PostgreSQL 通过 `localhost:5432` 提供服务。直接运行 `pg_isready`
会检查 `/tmp` 下的 Unix socket，在仅启用TCP监听时可能误报 `no response`。

教师演示前先重建数据，再运行：

```bash
./prepare_database.sh lesson05_demo
mvn -q package dependency:copy-dependencies
DB_URL=jdbc:postgresql://localhost:5432/lesson05_demo \
  java -Dfile.encoding=UTF-8 -cp 'target/classes:target/dependency/*' edu.ynu.p1.v04.TeacherDemo
```

周历中的 Course0/Course1 演示：

```bash
./prepare_database.sh lesson05_demo
./demo_course0_course1.sh lesson05_demo
```

Course0-A 故意不把 pgJDBC JAR 加入 classpath，预期出现 `ClassNotFoundException`；
Course0-B 加入 `target/dependency/*` 后输出 `DRIVER_OK` 和实际 JAR 位置；
Course1 使用 `PreparedStatement` 查询 S002 的历史修读记录，末行输出 `ROWS=1`。

多表连接 SQL 位于 `database/04_join_query.sql`。`database/05_join_error_lab.sql`
包含课堂诊断用的故意错误，只能按段执行，不能加入自动准备脚本。

并发场景的两名学生谁成功不固定，但必须恰好一人成功、一人收到 `CLASS_FULL`。

## 配置

默认数据库是 `lesson05_demo`，默认用户是当前 macOS 用户，默认空密码。也可复制 `config.example.properties` 为 `config.properties`，或设置 `DB_URL`、`DB_USER`、`DB_PASSWORD`。不要提交真实密码。

## 课堂观察点

1. 所有输入通过 `PreparedStatement` 绑定。
2. 每次选课在一个事务内完成，失败统一回滚。
3. `SELECT ... FOR UPDATE` 锁住目标教学班行，使“检查余量”和“写入”串行化。
4. 重修、同学期重复、共享协议、合作校名额和总容量在同一服务中按固定顺序检查。

规则优先级固定为：锁定并检查教学班、检查学生状态、检查历史重修资格、检查同期重复、检查跨校资格与配额、检查总容量、写入。历史资格先于同期重复，保证同一输入始终返回同一主拒绝原因。
