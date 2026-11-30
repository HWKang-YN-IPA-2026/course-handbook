package edu.ynu.course.lesson02;

public record TeachingClass(String classId, String courseId, String termId,
                            String hostSchoolId, int capacity,
                            boolean allowExternal, int externalCapacity) {
}
