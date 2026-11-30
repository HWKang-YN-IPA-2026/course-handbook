# 第05次课 Rose 基线重构验证记录

验证日期：2026-09-23

## 基线

- `第05次课课件.pptx`：28 页。
- 与 `第05次课课件-Rose风格最终教学版.pptx` 的 SHA-256 均为 `ff5bff04ec99d9cb358526d9fcc6232f7d995c30878817176331345cee366ebe`。
- 正式课件未修改。

## 软件制品验证

| 项目 | 结果 | 证据 |
|---|---|---|
| Java 17 源码编译 | 通过 | `javac -encoding UTF-8`，无错误 |
| shell 语法 | 通过 | 所有正式 `.sh` 经 `bash -n` |
| v0.2→v0.3→v0.4 迁移 | 通过 | 临时库 `lesson56_review` 实测 |
| 重复执行数据库准备 | 通过 | 新增扩展表清理步骤后复验 |
| AC-401 历史字段 | 通过 | PostgreSQL NOTICE |
| AC-402 历史通过/未通过数据 | 通过 | PostgreSQL NOTICE |
| AC-403 最后一席测试数据 | 通过 | PostgreSQL NOTICE |

Maven 项目已固定 pgJDBC `42.7.13`。本次检查环境未写入用户级 Maven 缓存，因此 JDBC 运行检查保留为 `run_checks.sh` 的课堂前执行项；源码编译和全部 PostgreSQL 迁移已通过。

## 修复记录

1. 正式制品改为沿用第04次课 PostgreSQL v0.3，不再使用旧 MySQL 模型。
2. 修正准备脚本中数据库参数与 SQL 文件参数混用的问题。
3. 增加重复重建时对 `course_sharing`、`school` 的有序清理。
4. 统一业务 ID 为字符串，延续既有课程、教学班和学生标识。
5. 加入可复现的重修、过期协议、合作校配额和最后一席并发场景。
