package edu.ynu.practice3.entity;
import jakarta.persistence.*;
@Entity @Table(name="schools") public class School { @Id @Column(length=20) private String id; @Column(nullable=false) private String name; protected School(){} public School(String id,String name){this.id=id;this.name=name;} public String getId(){return id;} }
