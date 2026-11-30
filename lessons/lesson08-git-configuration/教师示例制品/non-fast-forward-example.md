# 教师示例：非快进拒绝

事实：远端main在本地上次fetch之后新增Commit，本地也产生新Commit。直接push返回`[rejected] ... (fetch first)`。

处理顺序：fetch更新远端视图，比较`HEAD...origin/main`，确认双方内容后重放本地Commit，再次验证并push。示例只说明证据结构，学生必须使用本组实际输出。
