package edu.ynu.practice2;

public final class EnrollmentPolicy {
    public Result enroll(boolean studentActive, int capacity, int enrolled) {
        if (!studentActive) return Result.STUDENT_INACTIVE;
        if (capacity < 0 || enrolled < 0 || enrolled > capacity) return Result.DATA_ERROR;
        if (enrolled == capacity) return Result.CLASS_FULL;
        return Result.ENROLLED;
    }
}
