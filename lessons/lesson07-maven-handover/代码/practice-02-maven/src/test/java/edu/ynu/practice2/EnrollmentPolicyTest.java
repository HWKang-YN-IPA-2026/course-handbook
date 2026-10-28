package edu.ynu.practice2;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;

class EnrollmentPolicyTest {
    private final EnrollmentPolicy policy = new EnrollmentPolicy();
    @Test void enrollsWhenSeatExists() { assertEquals(Result.ENROLLED, policy.enroll(true, 2, 1)); }
    @Test void rejectsFullClass() { assertEquals(Result.CLASS_FULL, policy.enroll(true, 2, 2)); }
    @Test void rejectsInactiveStudent() { assertEquals(Result.STUDENT_INACTIVE, policy.enroll(false, 2, 1)); }
}
