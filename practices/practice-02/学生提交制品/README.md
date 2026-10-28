# 实践二学生提交制品

## 一、最终目录

```text
docs/practice-2/
├── lesson-07/                 # 交接、构建、故障与同伴复现
├── lesson-08/                 # 配置、状态、Issue、Commit与同步
├── lesson-09/                 # PR、Review、冲突、回归与发布
├── evidence-index.md          # P2-AC-01至15证据索引
├── acceptance-summary.md      # 综合验收命令、结果与结论
├── contribution-record.md     # 三名成员个人贡献
├── release-checklist.md       # G1至G8发布门
├── release-notes.md           # practice-2-v1.0说明
└── ai-use.md                  # AI使用与人工核验
```

阶段目录的详细文件以各课《学生任务与提交要求》为准；实践级文件只汇总和索引，不复制阶段日志。

## 二、阶段提交

| 课次 | 阶段 | 必交证据 | 截止点 |
|---|---|---|---|
| 第07次课 | P2-v0.1 | 交接、复现、任务、ADR、构建、故障、同伴复现、总结 | 课后提交 |
| 第08次课 | P2-v0.2 | 配置、状态、恢复、Issue、Commit、同步、同伴检查、总结 | 课后提交 |
| 第09次课 | practice-2-v1.0 | PR、Review、响应、两类冲突、回归、岗位、Release和标签 | 课后提交 |

## 三、证据规则

1. 文档记录命令、环境、返回状态、关键输出和结论；截图只能辅助说明。
2. Issue、Commit、PR、Review、Release和标签使用真实可访问链接或Commit SHA。
3. 教师示例不得复制为本组事实；模板中的提示文字应替换为实际内容。
4. 同一证据只保存在一个正式位置，其他文档使用相对链接。
5. 任何失败均保留原始事实、判断、恢复动作和重跑结果。
6. 不提交真实凭据、个人隐私、`target/`、IDE缓存、JAR、`.class`或`.DS_Store`。

## 四、可用模板

- 阶段协作：`role-handover-template.md`、`task-breakdown-template.md`、`issue-template.md`、`commit-evidence-template.md`
- 评审与恢复：`pull-request-template.md`、`code-review-template.md`、`conflict-resolution-template.md`
- 综合收束：`evidence-index-template.md`、`acceptance-summary-template.md`、`contribution-record-template.md`、`release-checklist-template.md`、`release-notes-template.md`
- 使用记录：`ai-use-template.md`

## 五、最终自检

- [ ] lesson-07、08、09阶段文件完整。
- [ ] evidence-index覆盖P2-AC-01至15且链接可打开。
- [ ] `mvn clean test package`从干净目录通过。
- [ ] 三人最低贡献和Review独立性满足要求。
- [ ] 两类冲突均有失败、决策、恢复和回归。
- [ ] 禁止文件与秘密扫描无结果。
- [ ] G1至G8全部通过。
- [ ] Release、标签和最终Commit一致。
- [ ] README能使非作者完成复现。

任一发布门未通过时，在release-checklist中记录“暂缓发布”，不得提交虚假的通过结论。
