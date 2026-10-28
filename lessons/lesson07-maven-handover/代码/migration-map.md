# 实践一到Maven目录的迁移映射

| 原制品 | Maven位置 | 原因 |
|---|---|---|
| Java正式源码 | `src/main/java` | 与测试和资源分离 |
| 验收或测试源码 | `src/test/java` | 由测试生命周期执行 |
| 示例配置 | `src/main/resources`或项目根目录 | 明确运行时资源 |
| 依赖JAR | `pom.xml`坐标 | 固定来源、版本和作用域 |
| 编译输出 | `target/` | 可删除、可重建、不提交 |
| 构建命令 | README和脚本 | 复核者得到唯一入口 |
