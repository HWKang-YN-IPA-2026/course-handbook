package edu.ynu.course.lesson02;

import java.util.List;

public final class AcceptanceCheck {
    private static final EnrollmentPolicy POLICY = new EnrollmentPolicy();
    private static final Course MATH = new Course("MATH101", "高等数学", RetakePolicy.FORBID_AFTER_PASS);
    private static final TeachingClass CLASS_01 = new TeachingClass("MATH101-01", "MATH101", "2026-FALL", "YNU", 60, true, 10);

    private AcceptanceCheck() {
    }

    public static void main(String[] args) {
        checkAllowed(context(new Student("20260001", "YNU"), null, List.of(), 40, 0), "AC1 本校学生正常选课");
        checkRejected(context(new Student("EXT00001", "KUST"), null, List.of(), 40, 0), "NO_AGREEMENT", "AC2 外校学生无协议");

        var agreement = new SharingAgreement("YNU", "KUST", "MATH101", "2026-FALL", 5);
        checkAllowed(context(new Student("EXT00001", "KUST"), agreement, List.of(), 40, 2), "AC3 外校学生有协议且有名额");
        checkRejected(context(new Student("EXT00001", "KUST"), agreement, List.of(), 40, 5), "EXTERNAL_QUOTA_FULL", "AC4 外校协议名额已满");

        var sameTermOtherClass = new EnrollmentRecord("20260001", "MATH101", "2026-FALL", "MATH101-02", false);
        checkRejected(context(new Student("20260001", "YNU"), null, List.of(sameTermOtherClass), 40, 0), "DUPLICATE_IN_TERM", "AC5 同课程不同教学班重复");

        var passedBefore = new EnrollmentRecord("20260001", "MATH101", "2025-FALL", "MATH101-03", true);
        checkRejected(context(new Student("20260001", "YNU"), null, List.of(passedBefore), 40, 0), "PASSED_COURSE", "AC6 及格后禁止重修");

        var failedBefore = new EnrollmentRecord("20260001", "MATH101", "2025-FALL", "MATH101-03", false);
        checkAllowed(context(new Student("20260001", "YNU"), null, List.of(failedBefore), 40, 0), "AC7 不及格后允许跨学期重修");
        checkRejected(context(new Student("20260001", "YNU"), null, List.of(), 60, 0), "CLASS_FULL", "AC8 教学班已满");
        System.out.println("复杂选课需求AC1至AC8全部通过");
    }

    private static EnrollmentContext context(Student student, SharingAgreement agreement,
                                             List<EnrollmentRecord> history, int count, int externalCount) {
        return new EnrollmentContext(student, MATH, CLASS_01, agreement, history, count, externalCount);
    }

    private static void checkAllowed(EnrollmentContext context, String scenario) {
        EnrollmentDecision decision = POLICY.decide(context);
        if (!decision.allowed()) throw new AssertionError(scenario + "失败：" + decision);
    }

    private static void checkRejected(EnrollmentContext context, String code, String scenario) {
        EnrollmentDecision decision = POLICY.decide(context);
        if (decision.allowed() || !decision.code().equals(code)) {
            throw new AssertionError(scenario + "失败：" + decision);
        }
    }
}
