package edu.ynu.course.lesson05;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public final class EnrollmentService {
    private final ConnectionFactory connectionFactory;

    public EnrollmentService(ConnectionFactory connectionFactory) { this.connectionFactory = connectionFactory; }

    public EnrollmentOutcome enroll(String studentId, long classId) throws SQLException {
        try (Connection connection = connectionFactory.open()) {
            connection.setAutoCommit(false);
            try {
                StudentRow student = findStudent(connection, studentId);
                ClassRow tc = lockClass(connection, classId);
                if (exists(connection,
                        "SELECT 1 FROM enrollment WHERE student_id=? AND course_id=? AND term_id=?",
                        studentId, tc.courseId(), tc.termId())) {
                    return rollback(connection, "DUPLICATE_IN_TERM", "同一学期已经选择该课程");
                }
                if (tc.forbidAfterPass() && exists(connection,
                        "SELECT 1 FROM enrollment WHERE student_id=? AND course_id=? AND passed=TRUE",
                        studentId, tc.courseId())) {
                    return rollback(connection, "PASSED_COURSE", "该课程及格后不允许再次选课");
                }
                if (count(connection,
                        "SELECT COUNT(*) FROM enrollment WHERE class_id=? AND status='ENROLLED'",
                        classId) >= tc.capacity()) {
                    return rollback(connection, "CLASS_FULL", "教学班已满");
                }
                if (student.schoolId() != tc.hostSchoolId()) {
                    EnrollmentOutcome external = checkExternal(connection, student, tc);
                    if (!external.success()) { connection.rollback(); return external; }
                }
                insertEnrollment(connection, studentId, tc);
                connection.commit();
                return EnrollmentOutcome.approved();
            } catch (Exception e) {
                connection.rollback();
                throw e;
            } finally {
                connection.setAutoCommit(true);
            }
        }
    }

    private StudentRow findStudent(Connection c, String studentId) throws SQLException {
        try (PreparedStatement s = c.prepareStatement("SELECT student_id,school_id FROM student WHERE student_id=?")) {
            s.setString(1, studentId);
            try (ResultSet rs = s.executeQuery()) {
                if (!rs.next()) throw new IllegalArgumentException("学生不存在：" + studentId);
                return new StudentRow(rs.getString(1), rs.getLong(2));
            }
        }
    }

    private ClassRow lockClass(Connection c, long classId) throws SQLException {
        String sql = """
                SELECT tc.class_id,tc.course_id,tc.term_id,tc.host_school_id,
                       tc.capacity,tc.allow_external,tc.external_capacity,c.retake_policy
                FROM teaching_class tc JOIN course c ON c.course_id=tc.course_id
                WHERE tc.class_id=? FOR UPDATE
                """;
        try (PreparedStatement s = c.prepareStatement(sql)) {
            s.setLong(1, classId);
            try (ResultSet rs = s.executeQuery()) {
                if (!rs.next()) throw new IllegalArgumentException("教学班不存在：" + classId);
                return new ClassRow(rs.getLong(1),rs.getLong(2),rs.getLong(3),rs.getLong(4),
                        rs.getInt(5),rs.getBoolean(6),rs.getInt(7),
                        "FORBID_AFTER_PASS".equals(rs.getString(8)));
            }
        }
    }

    private EnrollmentOutcome checkExternal(Connection c, StudentRow student, ClassRow tc) throws SQLException {
        if (!tc.allowExternal()) return EnrollmentOutcome.reject("EXTERNAL_CLOSED", "教学班不接收外校学生");
        String sql = "SELECT quota FROM course_sharing WHERE host_school_id=? AND partner_school_id=? AND course_id=? AND term_id=?";
        int agreementQuota;
        try (PreparedStatement s = c.prepareStatement(sql)) {
            s.setLong(1,tc.hostSchoolId()); s.setLong(2,student.schoolId());
            s.setLong(3,tc.courseId()); s.setLong(4,tc.termId());
            try (ResultSet rs = s.executeQuery()) {
                if (!rs.next()) return EnrollmentOutcome.reject("NO_AGREEMENT", "没有有效的跨校共享协议");
                agreementQuota=rs.getInt(1);
            }
        }
        String countSql="""
                SELECT COUNT(*) FROM enrollment e JOIN student s ON s.student_id=e.student_id
                WHERE e.class_id=? AND e.status='ENROLLED' AND s.school_id<>?
                """;
        int externalCount;
        try (PreparedStatement s=c.prepareStatement(countSql)) {
            s.setLong(1,tc.classId()); s.setLong(2,tc.hostSchoolId());
            try(ResultSet rs=s.executeQuery()){rs.next();externalCount=rs.getInt(1);}
        }
        if(externalCount>=Math.min(tc.externalCapacity(),agreementQuota))
            return EnrollmentOutcome.reject("EXTERNAL_QUOTA_FULL","外校学生名额已满");
        return EnrollmentOutcome.approved();
    }

    private boolean exists(Connection c,String sql,String studentId,long... values)throws SQLException{
        try(PreparedStatement s=c.prepareStatement(sql)){
            s.setString(1,studentId); for(int i=0;i<values.length;i++)s.setLong(i+2,values[i]);
            try(ResultSet rs=s.executeQuery()){return rs.next();}
        }
    }

    private int count(Connection c,String sql,long value)throws SQLException{
        try(PreparedStatement s=c.prepareStatement(sql)){s.setLong(1,value);try(ResultSet rs=s.executeQuery()){rs.next();return rs.getInt(1);}}
    }

    private void insertEnrollment(Connection c,String studentId,ClassRow tc)throws SQLException{
        String sql="INSERT INTO enrollment(student_id,class_id,course_id,term_id) VALUES(?,?,?,?)";
        try(PreparedStatement s=c.prepareStatement(sql)){
            s.setString(1,studentId);s.setLong(2,tc.classId());s.setLong(3,tc.courseId());s.setLong(4,tc.termId());
            if(s.executeUpdate()!=1)throw new SQLException("新增选课记录影响行数不是1");
        }
    }

    private EnrollmentOutcome rollback(Connection c,String code,String message)throws SQLException{
        c.rollback();return EnrollmentOutcome.reject(code,message);
    }

    private record StudentRow(String studentId,long schoolId){}
    private record ClassRow(long classId,long courseId,long termId,long hostSchoolId,
                            int capacity,boolean allowExternal,int externalCapacity,
                            boolean forbidAfterPass){}
}
