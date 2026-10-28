# Practice 3 v0.1

## Environment

JDK 17 or 21, Maven 3.9+, PostgreSQL. The Maven build produces Java 17 bytecode so members using either JDK can collaborate on the same baseline.

## Run

```bash
createdb practice3_jpa
P3_DB_URL=jdbc:postgresql://localhost:5432/practice3_jpa mvn clean test package
```

Override `P3_DB_USER` and `P3_DB_PASSWORD` when required. Tests recreate the schema and never store credentials.
