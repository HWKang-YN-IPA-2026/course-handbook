# 第05次课代码：复杂选课JDBC事务

本项目仍采用手工添加Connector/J，用一个数据库事务完成真实选课决策。

## 选课流程

查询学生；锁定教学班并读取课程、学期和重修政策；检查同学期重复及历史成绩；外校学生检查教学班开放、共享协议和外校名额；检查总容量；插入选课记录并提交。任一步失败则回滚。

## 运行准备

1. 执行第03、04次课SQL；
2. 将MySQL Connector/J放入`lib/`；
3. 复制`config.example.properties`为`config.properties`并填写课程账号；
4. 在IntelliJ IDEA中配置`src`、`resources`和驱动Library；
5. 运行`Main`。

```bash
javac -encoding UTF-8 -cp "lib/*" -d out src/edu/ynu/course/lesson05/*.java
java -cp "out:resources:lib/*" edu.ynu.course.lesson05.Main
```

真实配置和驱动JAR不得提交到GitHub。
