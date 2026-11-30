package edu.ynu.course.lesson02;

import java.util.List;

public record EnrollmentContext(Student student, Course course,
                                TeachingClass teachingClass,
                                SharingAgreement sharingAgreement,
                                List<EnrollmentRecord> history,
                                int enrolledCount, int externalEnrolledCount) {
}
