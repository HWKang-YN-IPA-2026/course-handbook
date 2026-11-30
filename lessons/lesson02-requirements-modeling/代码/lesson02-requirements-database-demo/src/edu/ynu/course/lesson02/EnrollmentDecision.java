package edu.ynu.course.lesson02;

public record EnrollmentDecision(boolean allowed, String code, String message) {
    public static EnrollmentDecision allow() {
        return new EnrollmentDecision(true, "OK", "允许选课");
    }

    public static EnrollmentDecision reject(String code, String message) {
        return new EnrollmentDecision(false, code, message);
    }
}
