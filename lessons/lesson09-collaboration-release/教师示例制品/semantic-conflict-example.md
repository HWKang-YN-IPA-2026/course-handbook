# 教师示例：语义冲突

源码分支提前一席返回`CLASS_FULL`，测试分支新增“最后一席应成功”场景。两个分支修改不同文件，Git文本合并成功，但测试输出`expected ENROLLED but was CLASS_FULL`。

依据既有容量规则保留有效测试，修复实现后执行`mvn clean test package`。示例用于课堂解释，不能作为学生小组的冲突证据。
