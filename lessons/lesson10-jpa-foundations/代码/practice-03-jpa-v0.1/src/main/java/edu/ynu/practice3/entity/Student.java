package edu.ynu.practice3.entity;
import jakarta.persistence.*;
@Entity @Table(name="students")
public class Student {
 @Id @Column(name="student_no",length=20) private String studentNo;
 @Column(nullable=false,length=80) private String name;
 @Column(nullable=false) private boolean active=true;
 protected Student(){}
 public Student(String studentNo,String name){this.studentNo=studentNo;this.name=name;}
 public String getStudentNo(){return studentNo;} public String getName(){return name;} public boolean isActive(){return active;}
 public void rename(String value){if(value==null||value.isBlank())throw new IllegalArgumentException("name required");name=value;}
 public void deactivate(){active=false;}
}