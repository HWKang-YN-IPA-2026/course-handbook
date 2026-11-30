from pathlib import Path
import re
import sqlite3

base = Path(__file__).parent.parent / "代码" / "iteration-02-class-term"
schema = (base / "01_schema.sql").read_text(encoding="utf-8")
seed = (base / "02_seed.sql").read_text(encoding="utf-8")

# SQLite等价执行仅验证表依赖与约束语义。课堂正式脚本仍使用PostgreSQL。
schema = schema.replace(
    "BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY",
    "INTEGER PRIMARY KEY AUTOINCREMENT",
)
seed = re.sub(r"DATE '([^']+)'", r"'\1'", seed)

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys = ON")
db.executescript(schema)
db.executescript(seed)

count = db.execute(
    "SELECT COUNT(*) FROM enrollment WHERE student_id='S001' AND course_id='MATH101' AND term_id='2026-FALL'"
).fetchone()[0]
assert count == 1

def must_fail(sql: str, label: str) -> str:
    try:
        db.execute(sql)
        db.commit()
    except sqlite3.IntegrityError as exc:
        db.rollback()
        return f"PASS {label}: {exc}"
    raise AssertionError(f"FAIL {label}: insert unexpectedly succeeded")

print("PASS schema and seed")
print("PASS normal count = 1")
print(must_fail(
    "INSERT INTO enrollment(student_id,class_id,course_id,term_id) VALUES ('S001','MATH101-01','MATH101','2026-FALL')",
    "same class duplicate",
))
print(must_fail(
    "INSERT INTO enrollment(student_id,class_id,course_id,term_id) VALUES ('S001','MATH101-02','MATH101','2026-FALL')",
    "cross class duplicate",
))
db.execute("INSERT INTO course(course_id,course_name) VALUES ('CS101','程序设计基础')")
db.commit()
print(must_fail(
    "INSERT INTO enrollment(student_id,class_id,course_id,term_id) VALUES ('S002','MATH101-02','CS101','2026-FALL')",
    "composite foreign key",
))

