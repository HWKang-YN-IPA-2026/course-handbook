package edu.ynu.practice3.entity;
import jakarta.persistence.*;
@Entity @Table(name="course_sharing") public class CourseSharing { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @ManyToOne(optional=false,fetch=FetchType.LAZY) private Course course; @ManyToOne(optional=false,fetch=FetchType.LAZY) private School guestSchool; @Column(nullable=false) private int quota; protected CourseSharing(){} public CourseSharing(Course c,School s,int q){course=c;guestSchool=s;quota=q;} }
