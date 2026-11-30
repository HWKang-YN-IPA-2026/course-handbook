# 第01次课代码：从需求到可验证结果

## 用途

本示例用于教师在第一次课演示：

1. 含糊需求不能直接指导可靠开发；
2. 用户故事说明角色、目标和价值；
3. 验收条件可以转换为可执行检查；
4. “程序运行一次”不等于“需求全部满足”。

本示例仅使用Java标准库，不需要数据库和第三方依赖。

## 目录

~~~text
src/
└── edu/ynu/course/
    ├── Student.java
    ├── StudentService.java
    ├── AcceptanceCheck.java
    └── Main.java
~~~

## 对应需求

用户故事：

> 作为任课教师，我希望按照学号或姓名查询学生，以便快速找到需要维护的学生记录。

验收条件：

- AC1：输入已存在的完整学号时，返回对应学生；
- AC2：输入姓名中的部分文字时，返回所有匹配学生；
- AC3：查询无结果时，返回空列表；
- AC4：输入为空白时，拒绝查询并给出明确错误。

## 编译与运行

在本目录执行：

~~~bash
javac -encoding UTF-8 -d out src/edu/ynu/course/*.java
java -cp out edu.ynu.course.Main
java -ea -cp out edu.ynu.course.AcceptanceCheck
~~~

第二条命令运行演示程序，第三条命令运行四项验收检查。

## 课堂提问

- 哪一条验收条件对应哪一段代码？
- 如果去掉trim处理，哪项检查会失败？
- 如果业务要求姓名只能完整匹配，需要修改需求、代码还是测试？
- 为什么空列表通常比返回null更安全？
