# 实践二Maven教师演示工程

本工程用一个最小选课规则保持实践一业务语义，重点演示Maven标准目录、依赖、测试和构建生命周期。

```bash
mvn clean test package
```

预期：3个测试通过并生成`target/practice-02-collaboration-0.1.0.jar`。`target/`不提交Git。

故障实验统一从上一级目录执行`./run_failure_labs.sh`。脚本只修改`/private/tmp`中的副本，记录失败后删除或重建副本，再对正式基线重新构建。本课不使用Git命令恢复文件；Git状态与恢复安排在第08次课。

完整教师演示可以从上一级目录执行：

```bash
./run_demo.sh
```
