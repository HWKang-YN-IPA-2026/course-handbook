package edu.ynu.course.lesson02;

import java.util.List;

public final class Main {
    private Main() {
    }

    public static void main(String[] args) {
        var student = new Student("20260001", "YNU");
        var course = new Course("MATH101", "高等数学", RetakePolicy.FORBID_AFTER_PASS);
        var teachingClass = new TeachingClass("MATH101-01", "MATH101", "2026-FALL", "YNU", 60, true, 10);
        var context = new EnrollmentContext(student, course, teachingClass, null, List.of(), 40, 0);
        EnrollmentDecision decision = new EnrollmentPolicy().decide(context);
        System.out.println(decision.code() + "：" + decision.message());
    }
}
