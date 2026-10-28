package edu.ynu.practice3.config;
import jakarta.persistence.*; import java.util.*;
public final class JpaFactory implements AutoCloseable {
 private final EntityManagerFactory emf;
 public JpaFactory(){
  Map<String,Object> p=new HashMap<>();
  p.put("jakarta.persistence.jdbc.url", env("P3_DB_URL","jdbc:postgresql://localhost:5432/practice3_jpa"));
  p.put("jakarta.persistence.jdbc.user", env("P3_DB_USER",System.getProperty("user.name")));
  p.put("jakarta.persistence.jdbc.password", env("P3_DB_PASSWORD",""));
  p.put("jakarta.persistence.schema-generation.database.action", env("P3_SCHEMA_ACTION","drop-and-create"));
  emf=Persistence.createEntityManagerFactory("practice3",p);
 }
 private static String env(String k,String d){String v=System.getenv(k);return v==null||v.isBlank()?d:v;}
 public EntityManager create(){return emf.createEntityManager();}
 public void close(){emf.close();}
}