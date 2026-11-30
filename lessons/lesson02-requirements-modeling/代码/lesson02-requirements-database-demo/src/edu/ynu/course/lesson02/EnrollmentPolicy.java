package edu.ynu.course.lesson02;

public final class EnrollmentPolicy {
    public EnrollmentDecision decide(EnrollmentContext context) {
        var student = context.student();
        var course = context.course();
        var teachingClass = context.teachingClass();

        if (!teachingClass.courseId().equals(course.courseId())) {
            return EnrollmentDecision.reject("CLASS_COURSE_MISMATCH", "教学班不属于目标课程");
        }

        boolean sameTermCourseExists = context.history().stream().anyMatch(record ->
                record.studentId().equals(student.studentId())
                        && record.courseId().equals(course.courseId())
                        && record.termId().equals(teachingClass.termId()));
        if (sameTermCourseExists) {
            return EnrollmentDecision.reject("DUPLICATE_IN_TERM", "同一学期不能重复选择同一课程");
        }

        boolean passedBefore = context.history().stream().anyMatch(record ->
                record.studentId().equals(student.studentId())
                        && record.courseId().equals(course.courseId())
                        && record.passed());
        if (passedBefore && course.retakePolicy() == RetakePolicy.FORBID_AFTER_PASS) {
            return EnrollmentDecision.reject("PASSED_COURSE", "该课程及格后不允许再次选课");
        }

        if (context.enrolledCount() >= teachingClass.capacity()) {
            return EnrollmentDecision.reject("CLASS_FULL", "教学班已满");
        }

        boolean external = !student.schoolId().equals(teachingClass.hostSchoolId());
        if (external) {
            if (!teachingClass.allowExternal()) {
                return EnrollmentDecision.reject("EXTERNAL_CLOSED", "教学班不接收外校学生");
            }
            SharingAgreement agreement = context.sharingAgreement();
            if (agreement == null
                    || !agreement.hostSchoolId().equals(teachingClass.hostSchoolId())
                    || !agreement.partnerSchoolId().equals(student.schoolId())
                    || !agreement.courseId().equals(course.courseId())
                    || !agreement.termId().equals(teachingClass.termId())) {
                return EnrollmentDecision.reject("NO_AGREEMENT", "本学期没有有效的课程共享协议");
            }
            int effectiveQuota = Math.min(teachingClass.externalCapacity(), agreement.quota());
            if (context.externalEnrolledCount() >= effectiveQuota) {
                return EnrollmentDecision.reject("EXTERNAL_QUOTA_FULL", "外校学生名额已满");
            }
        }
        return EnrollmentDecision.allow();
    }
}
