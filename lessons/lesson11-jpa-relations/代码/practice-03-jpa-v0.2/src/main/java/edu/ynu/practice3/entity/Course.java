package edu.ynu.practice3.entity;
import jakarta.persistence.*;
@Entity @Table(name="courses") public class Course { @Id @Column(length=20) private String id; @Column(nullable=false) private String name; @ManyToOne(optional=false,fetch=FetchType.LAZY) private School ownerSchool; protected Course(){} public Course(String id,String name,School s){this.id=id;this.name=name;this.ownerSchool=s;} public String getId(){return id;} public String getName(){return name;} }
