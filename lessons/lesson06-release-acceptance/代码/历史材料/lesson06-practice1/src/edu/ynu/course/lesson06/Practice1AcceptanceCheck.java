package edu.ynu.course.lesson06;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;

public final class Practice1AcceptanceCheck {
    private Practice1AcceptanceCheck() {}

    public static void main(String[] args) throws Exception {
        try (Connection connection = new ConnectionFactory(DbConfig.load()).open()) {
            check(tableCount(connection) == 7, "AC1失败：核心业务表数量不是7");
            check(mathClassCount(connection) >= 2, "AC2失败：高等数学没有多个教学班");
            check(sharingCount(connection) >= 1, "AC3失败：缺少跨校共享协议");
            check(hasSameTermUniqueConstraint(connection), "AC4失败：缺少同学期课程防重复约束");
            check(passedHistoryCount(connection) >= 1, "AC5失败：缺少历史及格记录");
            check(parameterizedNameQuery(connection, "小").equals("王小明"), "AC6失败：参数化学生查询错误");
            check(parameterizedNameQuery(connection, "%' OR '1'='1") == null,
                    "AC7失败：查询输入改变了SQL结构");
        }
        System.out.println("实践一结构与查询AC1至AC7全部通过");
    }

    private static int tableCount(Connection c) throws Exception {
        String sql="SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='student_course'";
        try(PreparedStatement s=c.prepareStatement(sql);ResultSet rs=s.executeQuery()){rs.next();return rs.getInt(1);}
    }

    private static int mathClassCount(Connection c) throws Exception {
        String sql="SELECT COUNT(*) FROM teaching_class tc JOIN course c ON c.course_id=tc.course_id WHERE c.course_code=?";
        try(PreparedStatement s=c.prepareStatement(sql)){s.setString(1,"MATH101");try(ResultSet rs=s.executeQuery()){rs.next();return rs.getInt(1);}}
    }

    private static int sharingCount(Connection c) throws Exception {
        try(PreparedStatement s=c.prepareStatement("SELECT COUNT(*) FROM course_sharing");ResultSet rs=s.executeQuery()){rs.next();return rs.getInt(1);}
    }

    private static boolean hasSameTermUniqueConstraint(Connection c) throws Exception {
        String sql="""
                SELECT COUNT(*) FROM information_schema.statistics
                WHERE table_schema='student_course' AND table_name='enrollment'
                  AND index_name='uk_student_course_term' AND non_unique=0
                """;
        try(PreparedStatement s=c.prepareStatement(sql);ResultSet rs=s.executeQuery()){rs.next();return rs.getInt(1)==3;}
    }

    private static int passedHistoryCount(Connection c) throws Exception {
        try(PreparedStatement s=c.prepareStatement("SELECT COUNT(*) FROM enrollment WHERE passed=TRUE");ResultSet rs=s.executeQuery()){rs.next();return rs.getInt(1);}
    }

    private static String parameterizedNameQuery(Connection c,String keyword)throws Exception{
        String sql="SELECT student_name FROM student WHERE student_name LIKE ? ORDER BY student_id LIMIT 1";
        try(PreparedStatement s=c.prepareStatement(sql)){s.setString(1,"%"+keyword+"%");try(ResultSet rs=s.executeQuery()){return rs.next()?rs.getString(1):null;}}
    }

    private static void check(boolean condition,String message){if(!condition)throw new AssertionError(message);}
}
