# 第09次课PR、冲突与发布实验

## 完整运行

```bash
./run_lesson09_demo.sh
```

预期末行：`LESSON09 DEMO PASS (L09-AC-01..03)`。

## 连续验证实践二

```bash
./run_practice2_acceptance.sh
```

该入口依次运行第07课构建接手、第08课配置管理和第09课评审冲突实验。

## 实验组成

- `pr_review_lab.sh`：从具体Review到作者修订和复验。
- `conflict-lab/run_conflict_lab.sh`：稳定复现文本冲突。
- `conflict-lab/resolve_conflict_lab.sh`：组合双方意图，检查标记和双父Commit。
- `semantic_conflict_lab.sh`：文本自动合并但业务测试失败。
- `semantic_conflict_recovery.sh`：回到业务规则修复并全量回归。

本地脚本用于保证课堂可重复性；真实PR、Review、Release和标签在小组GitHub仓库完成。
