package edu.ynu.practice3;

import edu.ynu.practice3.config.JpaFactory;
import edu.ynu.practice3.dao.EnrollmentDao;
import edu.ynu.practice3.entity.AcademicTerm;
import edu.ynu.practice3.entity.Course;
import edu.ynu.practice3.entity.School;
import edu.ynu.practice3.entity.Student;
import edu.ynu.practice3.entity.TeachingClass;
import edu.ynu.practice3.service.EnrollmentService;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

class EnrollmentServiceTest {
    private JpaFactory factory;
    private EntityManager entityManager;
    private Student firstStudent;
    private Student secondStudent;
    private TeachingClass teachingClass;

    @BeforeEach
    void prepareMinimumScenario() {
        factory = new JpaFactory();
        entityManager = factory.create();
        entityManager.getTransaction().begin();
        School school = new School("YNU", "云南大学");
        firstStudent = new Student("S1", "甲", school);
        secondStudent = new Student("S2", "乙", school);
        AcademicTerm term = new AcademicTerm("T", "秋");
        Course course = new Course("C", "数据库", school);
        teachingClass = new TeachingClass("TC", course, term, 1);
        entityManager.persist(school);
        entityManager.persist(firstStudent);
        entityManager.persist(secondStudent);
        entityManager.persist(term);
        entityManager.persist(course);
        entityManager.persist(teachingClass);
        entityManager.getTransaction().commit();
    }

    @AfterEach
    void closeResources() {
        if (entityManager != null && entityManager.getTransaction().isActive()) {
            entityManager.getTransaction().rollback();
        }
        if (entityManager != null) entityManager.close();
        if (factory != null) factory.close();
    }

    @Test
    void lastSeatSucceedsThenClassIsFull() {
        EnrollmentService service = new EnrollmentService(entityManager);
        assertNotNull(service.enroll(firstStudent, teachingClass).getId());
        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> service.enroll(secondStudent, teachingClass)
        );
        assertEquals("CLASS_FULL", exception.getMessage());
        assertEquals(1L, new EnrollmentDao(entityManager).countByClass("TC"));
    }
}
