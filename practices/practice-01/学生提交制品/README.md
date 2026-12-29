# 实践一学生提交制品

本目录规定学生“用户登录系统”实践一从v0.1到v1.0的提交内容。课堂教师演示使用选课系统，但学生不得提交教师选课示例作为本组作业。学生应把模板复制到小组仓库的`docs/practice-1/`，按课次持续修改，不要在第6次课一次性补齐。

## 每次课提交检查点

| 课次 | 版本 | 必交制品 | GitHub证据 | 截止点 |
|---|---|---|---|---|
| 第2次 | v0.1 | 需求、用例图、活动图、时序图、领域类图、验收条件及最小Java代码 | Commit、`CONTRIBUTORS.md`；Issue/PR为可选过程证据 | 第2次课后24小时 |
| 第3次 | v0.2 | 登录尝试与会话需求、UML模型v0.2及变化说明、关系模型、Schema、ADR-001 | Commit、同伴检查记录、标签`p1-iter-2-audit-session`；Issue/PR可选 | 第3次课后24小时 |
| 第4次 | v0.3 | 登录数据SQL查询、聚合、写入、修改、删除、回滚、差异说明与测试报告 | Commit、SQL同伴检查、标签`p1-iter-3-login-sql`；Issue/PR可选 | 第4次课后24小时 |
| 第5次 | v0.4 | 登录需求与UML变化、JDBC登录事务、失败计数与锁定、会话管理、ADR-003、测试报告 | Commit、测试复核、标签`p1-iter-4-jdbc-lockout`；Issue/PR可选 | 第5次课后24小时 |
| 第6次 | v1.0 | 最终需求、验收、模型、迭代日志、证据索引、最终测试报告、完整代码 | 现场变更Commit、标签`practice-1-v1.0`、Release；Issue/PR可选 | 课堂验收结束前 |

第2次课也应创建检查点标签`p1-iter-1-basic`。

## 推荐目录

```text
team-xx-login/
├── README.md
├── .gitignore
├── docs/practice-1/
│   ├── requirements-v0.1.md
│   ├── requirements-v0.2.md
│   ├── requirements-v0.3.md
│   ├── requirements-v0.4.md
│   ├── requirements-final.md
│   ├── acceptance-v0.1.md
│   ├── acceptance-final.md
│   ├── data-model-v0.2.md
│   ├── data-model-v0.3.md
│   ├── data-model-final.md
│   ├── uml-model-v0.1.md
│   ├── uml-model-v0.2.md
│   ├── uml-model-v0.3.md
│   ├── uml-model-v0.4.md
│   ├── uml-model-final.md
│   ├── iteration-log.md
│   ├── evidence-index.md
│   ├── ai-use.md
│   ├── test-report-v0.3.md
│   ├── test-report-v0.4.md
│   ├── test-report-final.md
│   └── decisions/
│       ├── ADR-001-login-attempt-session.md
│       ├── ADR-002-login-query-and-index.md
│       └── ADR-003-lockout-transaction.md
├── database/
├── src/
└── resources/config.example.properties
```

## 提交有效性

- 文档中的规则编号、验收编号、代码和测试必须能够相互引用。
- 使用Issue/PR时，每个PR只解决本轮Issue，不提交与本轮无关的大量文件；第02至第06次课不把Issue、分支和PR设为必交项。
- 三名成员都要留下Commit、同伴检查或Review证据，并能解释本人参与内容。
- 允许使用AI辅助，但必须填写`ai-use.md`并说明人工验证方法。
- 真实密码、数据库账号、IDE缓存和编译产物不得进入仓库。
- UML图除PNG或SVG外，还必须提交可修改的`.puml`或等价源文件。

## 通用模板

- `requirements-template.md`：分轮需求变化。
- `uml-model-template.md`：UML变化与数据库映射。
- `adr-template.md`：关键设计决策。
- `acceptance-template.md`：验收条件与回归结论。
- `test-report-template.md`：实际执行和缺陷修复。
- `iteration-log-template.md`：v0.1至v1.0演化记录。
- `evidence-index-template.md`：版本与个人贡献证据。
- `ai-use-template.md`：AI辅助及人工验证记录。
- `release-notes-template.md`：最终发布说明。
- `handover-template.md`：原岗位交接记录。
