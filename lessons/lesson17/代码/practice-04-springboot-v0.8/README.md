# 实践四 v0.8

第17次课正式代码。

```bash
createdb practice45
export P4_DB_USER="$USER"
mvn clean test package
mvn spring-boot:run
```

数据库连接可用`P4_DB_URL`、`P4_DB_USER`和`P4_DB_PASSWORD`覆盖。禁止提交真实凭据。
