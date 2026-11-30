package edu.ynu.course.lesson02;

public record SharingAgreement(String hostSchoolId, String partnerSchoolId,
                               String courseId, String termId, int quota) {
}
