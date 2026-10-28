-- PostgreSQL baseline for practice 3. Hibernate tests recreate equivalent tables.
CREATE TABLE IF NOT EXISTS schools(id varchar(20) PRIMARY KEY,name varchar(80) NOT NULL);
CREATE TABLE IF NOT EXISTS academic_terms(id varchar(20) PRIMARY KEY,name varchar(80) NOT NULL);
