# UML模型说明

- 版本：v0.x
- 对应需求版本：
- 建模负责人：
- 评审PR：

## 本轮模型变化

| 图 | 上一版保留元素 | 本轮新增/修改/删除 | 对应需求或规则 | 变化理由 |
|---|---|---|---|---|
| 用例图 |  |  |  |  |
| 活动图 |  |  |  |  |
| 时序图 |  |  |  |  |
| 领域类图 |  |  |  |  |

## 用例图

说明参与者、系统边界、用例及必要的`include`或`extend`关系。

```plantuml
@startuml
left to right direction
actor 学生
rectangle 选课系统 {
  usecase "提交选课" as UC1
}
学生 -- UC1
@enduml
```

## 活动图

细化核心用例的开始、动作、判断分支、失败路径和结束。每个失败分支应关联验收条件。

```plantuml
@startuml
start
:接收选课请求;
if (学生状态正常?) then (是)
  :继续检查;
else (否)
  :返回拒绝原因;
  stop
endif
stop
@enduml
```

## 时序图

将用例步骤分配给参与者、入口、Service、DAO和Database，并标出返回结果及事务范围。

```plantuml
@startuml
actor Student
participant UI
participant EnrollmentService
database Database
Student -> UI: enroll(studentId, classId)
UI -> EnrollmentService: enroll(...)
EnrollmentService -> Database: 参数化查询/写入
Database --> EnrollmentService: 数据或异常
EnrollmentService --> Student: 成功或拒绝原因
@enduml
```

## 领域类图

至少标明类名、重要属性、必要操作、关联及基数。领域类名应与需求术语一致。

```plantuml
@startuml
class Student {
  studentId: String
  status: StudentStatus
}
class TeachingClass {
  classId: String
  capacity: int
}
class Enrollment
Student "1" -- "0..*" Enrollment
TeachingClass "1" -- "0..*" Enrollment
@enduml
```

## UML到数据库的映射

| UML元素 | 数据库元素 | 映射说明 |
|---|---|---|
| 类 | 表 |  |
| 标识属性 | 主键 |  |
| 1:N关联 | 多方外键 |  |
| N:M关联 | 关联表 |  |
| 基数或规则 | NOT NULL、UNIQUE或CHECK |  |

## 评审问题

- UML图是否与当前需求版本一致？
- 活动图的每个失败分支是否有验收场景？
- 时序图中的职责是否与代码分层一致？
- 类图关系和基数是否能映射到Schema？
- 图中是否意外包含尚未公布的后续需求？
