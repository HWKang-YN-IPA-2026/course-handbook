package edu.ynu.course.lesson05;

public record EnrollmentView(
        String studentId,
        String studentName,
        String courseCode,
        String courseName,
        String status
) {
}
