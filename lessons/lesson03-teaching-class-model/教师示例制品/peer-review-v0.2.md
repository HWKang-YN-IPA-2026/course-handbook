# v0.2同伴检查示例

- 被检查版本：教师示例v0.2
- 检查重点：跨班重复约束

## 发现的问题

初稿只设置`UNIQUE(student_id, class_id)`。该约束只能阻止S001重复选择MATH101-01，不能阻止S001再选择MATH101-02。

## 修改

1. 在Enrollment保存`course_id`和`term_id`。
2. 增加`UNIQUE(student_id, course_id, term_id)`。
3. 增加从Enrollment到TeachingClass的复合外键，防止冗余值不一致。

## 复核证据

- 同班重复失败。
- 跨班重复失败。
- 错误课程或学期组合失败。

