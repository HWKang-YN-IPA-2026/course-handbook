package edu.ynu.practice4.web;
import edu.ynu.practice4.repository.CourseRepository; import edu.ynu.practice4.service.EnrollmentService; import jakarta.validation.Valid; import java.net.URI; import java.util.*; import org.springframework.http.*; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api") public class CourseSelectionController{private final CourseRepository courses;private final EnrollmentService service;public CourseSelectionController(CourseRepository c,EnrollmentService s){courses=c;service=s;}
 @GetMapping("/courses") List<CourseResponse> courses(){return courses.findAll().stream().map(c->new CourseResponse(c.getCode(),c.getName())).toList();}
 @GetMapping("/students/{studentNo}/enrollments") List<EnrollmentResponse> byStudent(@PathVariable String studentNo){return service.byStudent(studentNo).stream().map(EnrollmentResponse::from).toList();}
 @PostMapping("/enrollments") ResponseEntity<EnrollmentResponse> enroll(@Valid @RequestBody EnrollRequest r){var e=service.enroll(r.studentNo(),r.teachingClassId());return ResponseEntity.created(URI.create("/api/enrollments/"+e.getId())).body(EnrollmentResponse.from(e));}
 @DeleteMapping("/enrollments/{id}") ResponseEntity<Void> cancel(@PathVariable long id){service.cancel(id);return ResponseEntity.noContent().build();}
}
