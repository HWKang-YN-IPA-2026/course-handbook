# 选课系统 v1.0 发布验收

本目录是第06次课唯一正式验收入口。它不维护另一套应用代码，而是从空数据库重放第04、05次课正式演化链，并对同一候选提交执行AC-01至AC-11及可靠性、安全发布门检查。

## 运行

```bash
./verify_environment.sh
createdb -h localhost lesson06_acceptance
./run_acceptance.sh lesson06_acceptance
```

预期末行：

```text
LESSON-06 RELEASE ACCEPTANCE PASSED (AC-01..AC-11)
```

脚本会重建 `public` 下的课程表，勿对保存其他数据的数据库执行。

## 验收层次

- AC-01..AC-10：结构、约束、测试数据、回滚和索引的 PostgreSQL 证据。
- AC-11：复用第05次课 JDBC 集成检查，覆盖规则、事务和最后一席并发。
- RG-01：演示异常处理、try-with-resources资源释放和SQL注入对照。
- RG-02：检查凭据、忽略文件和PreparedStatement证据。
- AC-12：教师课堂发布的现场变化题，只记录题目、提交和复验结果，不提前写入自动脚本。

## 发布

先在`release-candidate.md`记录RC1提交。现场变化产生RC2后，必须重新运行全部检查。发布检查、追溯和独立复核均通过后，方可创建指向RC2的`practice-1-v1.0`标签。
