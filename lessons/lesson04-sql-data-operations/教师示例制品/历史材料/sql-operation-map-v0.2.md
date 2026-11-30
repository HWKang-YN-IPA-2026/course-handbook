# 选课系统SQL操作映射（教师示例）

| 业务问题 | 数据对象 | 操作 | 验证重点 |
| --- | --- | --- | --- |
| 有哪些开放教学班 | teaching_class | SELECT＋WHERE＋ORDER BY | 字段、条件、排序 |
| 为S002登记选课 | enrollment | INSERT＋RETURNING | 写入后按业务键复查 |
| 调整01班容量 | teaching_class | SELECT→UPDATE WHERE→SELECT | 只影响目标行 |
| 撤销一次删除演示 | enrollment | BEGIN→DELETE→ROLLBACK | 回滚后记录恢复 |
| 统计已有选课记录的班级人数 | enrollment | COUNT＋GROUP BY | 统计粒度与缺失零记录班 |

数据库约束直接拒绝重复选课和错误外键。满班、关闭班和学生状态需要应用服务检查。
