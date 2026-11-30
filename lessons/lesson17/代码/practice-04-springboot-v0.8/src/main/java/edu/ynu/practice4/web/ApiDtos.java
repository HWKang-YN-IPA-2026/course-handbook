package edu.ynu.practice4.web;
import jakarta.validation.constraints.NotBlank;
record EnrollRequest(@NotBlank String studentNo,@NotBlank String teachingClassId){}
record EnrollmentResponse(Long id,String studentNo,String teachingClassId,String courseCode,String courseName,String status){static EnrollmentResponse from(edu.ynu.practice4.entity.Enrollment e){return new EnrollmentResponse(e.getId(),e.getStudent().getStudentNo(),e.getTeachingClass().getId(),e.getTeachingClass().getCourse().getCode(),e.getTeachingClass().getCourse().getName(),e.getStatus());}}
record CourseResponse(String code,String name){}
