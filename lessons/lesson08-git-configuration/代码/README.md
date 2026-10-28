# 第08次课Git配置管理实验

## 完整运行

```bash
./run_lesson08_demo.sh
```

预期末行：`LESSON08 DEMO PASS (L08-AC-01..04)`。

## 实验组成

| 脚本 | 目的 |
|---|---|
| `run_config_audit_lab.sh` | 配置项、禁止项、已跟踪生成物和索引修复 |
| `run_state_lab.sh` | 工作区、暂存区、Commit三种状态 |
| `run_restore_lab.sh` | 取消暂存和恢复工作区的差异 |
| `run_atomic_commit_lab.sh` | Issue、分支和原子Commit证据 |
| `run_remote_sync_lab.sh` | fetch后的behind和快进同步 |
| `run_non_fast_forward_lab.sh` | 非快进拒绝、检查、重放和重试 |

所有脚本使用`/private/tmp`中的临时仓库，不修改正式课程材料的Git历史。学生在本组GitHub仓库完成真实Issue、分支和推送证据。
