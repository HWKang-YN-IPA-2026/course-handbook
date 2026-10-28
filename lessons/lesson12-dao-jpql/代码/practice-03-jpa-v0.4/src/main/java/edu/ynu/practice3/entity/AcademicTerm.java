package edu.ynu.practice3.entity;
import jakarta.persistence.*;
@Entity @Table(name="academic_terms") public class AcademicTerm { @Id @Column(length=20) private String id; @Column(nullable=false) private String name; protected AcademicTerm(){} public AcademicTerm(String id,String name){this.id=id;this.name=name;} public String getId(){return id;} }
