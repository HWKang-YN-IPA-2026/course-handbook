-- 按容量降序、班号升序显示教学班。
SELECT class_id, class_name, capacity, status
FROM teaching_class
ORDER BY capacity DESC, class_id ASC;

-- 统计已有选课记录的教学班人数。
SELECT class_id, COUNT(*) AS enrolled_count
FROM enrollment
GROUP BY class_id
ORDER BY enrolled_count DESC, class_id ASC;

-- 只保留达到1人的分组。
SELECT class_id, COUNT(*) AS enrolled_count
FROM enrollment
GROUP BY class_id
HAVING COUNT(*) >= 1
ORDER BY class_id;

-- 提醒：没有选课记录的教学班不会出现在以上结果中；第05次课用LEFT JOIN解决。
