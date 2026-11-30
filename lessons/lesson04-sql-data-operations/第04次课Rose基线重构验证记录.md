# 第04次课周历对齐重构验证记录

验证日期：2026-09-23

## 课件

| 项目 | 结果 |
|---|---|
| 页数与比例 | 28页，16:9 |
| 历史基线SHA-256 | `0075609ab25b7b9f3644f542288e6f22721d9e0beb733879e0182811493629c3` |
| 当前正式SHA-256 | `c7006b9c2fb5c9e186e9474ecd4cf1ad2a65e53259d4640676790dbf9c7bedc6` |
| PPTX包结构 | PASS，0 finding |
| 页面几何 | PASS，0 warning |
| 全量渲染 | PASS，28页 |
| 原尺寸复核 | 代码页、风险页、v0.3→v0.4页、提交页通过 |
| 兼容性打开 | LibreOffice成功打开并导出28页PDF |
| 冗余关系清理 | 28组历史批注和未使用媒体已清除 |

## 周历落实

- SELECT与WHERE：第4、5、10、11页；
- 排序：第12页；
- 聚合与GROUP BY：第13、14页；
- INSERT：第15、16页；
- UPDATE：第17、18页；
- DELETE：第19页；
- 无条件更新风险与ROLLBACK：第20、21页；
- SQL基础练习与提交：第22、28页。

## PostgreSQL实测

从真正空的临时数据库执行完整正式链：

- AC-301 v0.3迁移与回填：PASS；
- AC-302 固定基线行：PASS；
- AC-303 聚合预期：PASS；
- AC-304 INSERT回滚无残留：PASS；
- AC-305 临时DELETE隔离：PASS；
- AC-306 无WHERE UPDATE回滚：PASS。

临时数据库已删除。

## Skill

已安装`~/.codex/skills/courseware-evolution/`。Skill包含周历落实、版本演化证据、制品追溯、投影审查和日历/PPT关键词比较脚本。脚本已针对本课周历与修改前课件试跑。
