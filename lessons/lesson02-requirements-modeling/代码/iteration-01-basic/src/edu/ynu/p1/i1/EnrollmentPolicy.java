package edu.ynu.p1.i1;

import java.util.Set;

public final class EnrollmentPolicy {
    public Decision decide(Student student, Course course, Set<String> selectedCourseCodes) {
        if (student == null || !student.active()) {
            return Decision.reject("BR-001: student is missing or inactive");
        }
        if (course == null || !course.open()) {
            return Decision.reject("BR-002: course is missing or closed");
        }
        if (!course.hasSeat()) {
            return Decision.reject("BR-003: course is full");
        }
        if (selectedCourseCodes.contains(course.code())) {
            return Decision.reject("BR-004: duplicate request");
        }
        return Decision.accept();
    }

    public record Decision(boolean accepted, String message) {
        static Decision accept() {
            return new Decision(true, "accepted");
        }

        static Decision reject(String message) {
            return new Decision(false, message);
        }
    }
}

