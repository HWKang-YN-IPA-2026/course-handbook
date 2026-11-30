# 第06次课代码：复杂选课实践一验收

实践一不再以“完成学生表CRUD”为合格标准，而要求小组证明跨校共享、课程与教学班分离、同学期防重复及跨学期重修规则能够被设计、实现和验证。

## 运行参考检查

1. 执行第03次课`01_schema.sql`、`02_seed.sql`；
2. 执行第04次课`01_enrollment_data.sql`；
3. 把Connector/J放入`lib/`；
4. 配置`resources/config.properties`；
5. 运行`Practice1AcceptanceCheck`。

```bash
javac -encoding UTF-8 -cp "lib/*" -d out src/edu/ynu/course/lesson06/*.java
java -cp "out:resources:lib/*" edu.ynu.course.lesson06.Practice1AcceptanceCheck
```

该程序只读取数据库，检查核心表、课程与教学班关系、跨校协议、防重复唯一约束、历史及格记录和参数化查询。

学生项目还必须实现自己的选课写入流程，并接受现场规则变更。
