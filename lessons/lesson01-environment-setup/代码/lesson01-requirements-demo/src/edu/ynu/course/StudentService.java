package edu.ynu.course;

import java.util.List;
import java.util.Locale;

public final class StudentService {
    private final List<Student> students;

    public StudentService(List<Student> students) {
        this.students = List.copyOf(students);
    }

    public List<Student> search(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            throw new IllegalArgumentException("查询条件不能为空");
        }

        String normalized = keyword.trim().toLowerCase(Locale.ROOT);
        return students.stream()
                .filter(student ->
                        student.id().equals(normalized)
                                || student.name().toLowerCase(Locale.ROOT).contains(normalized))
                .toList();
    }
}
