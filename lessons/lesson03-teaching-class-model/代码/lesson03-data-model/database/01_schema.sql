DROP DATABASE IF EXISTS student_course;
CREATE DATABASE student_course CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE student_course;

CREATE TABLE school (
    school_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    school_code VARCHAR(20) NOT NULL UNIQUE,
    school_name VARCHAR(100) NOT NULL
);

CREATE TABLE student (
    student_id VARCHAR(20) PRIMARY KEY,
    student_name VARCHAR(40) NOT NULL,
    school_id BIGINT NOT NULL,
    CONSTRAINT fk_student_school FOREIGN KEY (school_id) REFERENCES school(school_id)
);

CREATE TABLE academic_term (
    term_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    term_code VARCHAR(20) NOT NULL UNIQUE,
    term_name VARCHAR(50) NOT NULL
);

CREATE TABLE course (
    course_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_name VARCHAR(100) NOT NULL,
    credits DECIMAL(3,1) NOT NULL,
    retake_policy VARCHAR(30) NOT NULL,
    CONSTRAINT chk_course_credits CHECK (credits > 0),
    CONSTRAINT chk_retake_policy CHECK (retake_policy IN ('FORBID_AFTER_PASS', 'ALLOW_IMPROVEMENT'))
);

CREATE TABLE teaching_class (
    class_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    class_code VARCHAR(30) NOT NULL UNIQUE,
    course_id BIGINT NOT NULL,
    term_id BIGINT NOT NULL,
    host_school_id BIGINT NOT NULL,
    capacity INT NOT NULL,
    allow_external BOOLEAN NOT NULL DEFAULT FALSE,
    external_capacity INT NOT NULL DEFAULT 0,
    CONSTRAINT uk_class_identity UNIQUE (class_id, course_id, term_id),
    CONSTRAINT fk_class_course FOREIGN KEY (course_id) REFERENCES course(course_id),
    CONSTRAINT fk_class_term FOREIGN KEY (term_id) REFERENCES academic_term(term_id),
    CONSTRAINT fk_class_school FOREIGN KEY (host_school_id) REFERENCES school(school_id),
    CONSTRAINT chk_class_capacity CHECK (capacity > 0),
    CONSTRAINT chk_external_capacity CHECK (external_capacity BETWEEN 0 AND capacity)
);

CREATE TABLE course_sharing (
    sharing_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    host_school_id BIGINT NOT NULL,
    partner_school_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    term_id BIGINT NOT NULL,
    quota INT NOT NULL,
    CONSTRAINT uk_course_sharing UNIQUE (host_school_id, partner_school_id, course_id, term_id),
    CONSTRAINT fk_sharing_host FOREIGN KEY (host_school_id) REFERENCES school(school_id),
    CONSTRAINT fk_sharing_partner FOREIGN KEY (partner_school_id) REFERENCES school(school_id),
    CONSTRAINT fk_sharing_course FOREIGN KEY (course_id) REFERENCES course(course_id),
    CONSTRAINT fk_sharing_term FOREIGN KEY (term_id) REFERENCES academic_term(term_id),
    CONSTRAINT chk_different_school CHECK (host_school_id <> partner_school_id),
    CONSTRAINT chk_sharing_quota CHECK (quota >= 0)
);

CREATE TABLE enrollment (
    enrollment_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    student_id VARCHAR(20) NOT NULL,
    class_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    term_id BIGINT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ENROLLED',
    final_score DECIMAL(5,2) NULL,
    passed BOOLEAN NULL,
    enrolled_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_student_course_term UNIQUE (student_id, course_id, term_id),
    CONSTRAINT fk_enrollment_student FOREIGN KEY (student_id) REFERENCES student(student_id),
    CONSTRAINT fk_enrollment_class FOREIGN KEY (class_id, course_id, term_id)
        REFERENCES teaching_class(class_id, course_id, term_id),
    CONSTRAINT chk_enrollment_status CHECK (status IN ('ENROLLED', 'DROPPED', 'COMPLETED')),
    CONSTRAINT chk_final_score CHECK (final_score IS NULL OR final_score BETWEEN 0 AND 100)
);
