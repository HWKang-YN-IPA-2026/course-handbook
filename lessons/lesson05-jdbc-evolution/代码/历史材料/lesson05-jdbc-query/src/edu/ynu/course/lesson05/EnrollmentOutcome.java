package edu.ynu.course.lesson05;

public record EnrollmentOutcome(boolean success, String code, String message) {
    public static EnrollmentOutcome approved() { return new EnrollmentOutcome(true, "OK", "选课成功"); }
    public static EnrollmentOutcome reject(String code, String message) { return new EnrollmentOutcome(false, code, message); }
}
