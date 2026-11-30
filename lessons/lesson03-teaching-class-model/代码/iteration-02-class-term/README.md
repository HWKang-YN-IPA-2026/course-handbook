# v0.2 课程、教学班与学期

本版本用一个反例推动重构：同一学期中，高等数学01班和02班属于同一课程。学生不能同时选择两个班。

## 课堂演示顺序

```text
00_v01_counterexample.sql     # 独立演示旧模型失败
01_schema.sql                 # 建立v0.2
02_seed.sql                   # 插入同课程、同学期的两个教学班
03_checks.sql                 # 正常查询
04_negative_same_class.sql    # 同班重复，应失败
05_negative_cross_class.sql   # 跨班重复，应失败
06_negative_fk.sql            # 冗余键不一致，应失败
07_query_plan.sql             # 查看查询与索引用途
```

`00_v01_counterexample.sql`使用单独的`v01_`表，不会破坏v0.2演示环境。04—06脚本都包含一条预期失败的语句，应逐个执行；某个脚本失败正是约束生效的证据，不要一次性批量执行。

课件第32页的`03_checks.sql`是教师主演示文件；第42页的`03_model_checks.sql`是学生仓库提交文件。两者职责不同，学生文件还要记录负向验收证据。AC-002（满班）和AC-003（关闭班）由后续服务层验证，本课DDL和脚本仅提供容量、状态字段及其取值约束，不声称数据库能自动阻止满班或关闭班选课。

## 设计提醒

仅对`(student_id, teaching_class_id)`设置唯一约束，只能防止重复提交同一教学班，不能阻止学生改选同一课程的另一个班。本例在`enrollment`冗余保存`course_id`和`term_id`，并用组合外键保证它们与教学班一致，从而让数据库可以设置业务唯一约束。

## PostgreSQL运行示例

当前授课电脑已配置：

- PostgreSQL 10.15服务：`com.openai.lesson03-postgresql`
- 地址：`localhost:5432`
- 数据库：`course_demo`
- 用户：`khw`

新终端会自动从`~/.zshrc`获得`psql`路径。已有终端可先执行`source ~/.zshrc`。用`pg_isready`检查服务；用`launchctl kickstart -k gui/$(id -u)/com.openai.lesson03-postgresql`重新启动服务。

```bash
psql -d course_demo -f 01_schema.sql
psql -d course_demo -f 02_seed.sql
psql -d course_demo -f 03_checks.sql
```

负向演示可单独执行`psql -X -v ON_ERROR_STOP=1 -d course_demo -f 04_negative_same_class.sql`（05、06同理）。出现唯一约束或复合外键错误且命令返回非零值是预期结果；每次重新演示前先按01、02顺序重建数据。

授课机的PostgreSQL已启动并创建专用数据库`course_demo`后，可运行`bash verify_postgres.sh`完成原始脚本检查；脚本会重建该库中的演示表，核对正常记录数及负向场景的SQLSTATE（23505、23503）。请保存完整终端输出作为实际PostgreSQL验证记录。

## 成功标准

- 两个教学班均能查出，并显示不同教师、时间和容量。
- S001在MATH101、2026秋季只有一条Enrollment。
- 04、05、06中的插入均被数据库拒绝。
- 重新执行01、02、03可以从空库恢复相同结果。

详细预期见`预期结果.md`。
