package edu.ynu.course.lesson05;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public final class EnrollmentQueryDao {
    private static final String QUERY_BY_STUDENT_NAME = """
            SELECT s.student_id,
                   s.name AS student_name,
                   c.course_code,
                   c.course_name,
                   e.status
            FROM enrollment e
            JOIN student s ON s.student_id = e.student_id
            JOIN course c ON c.course_id = e.course_id
            WHERE s.name LIKE ?
            ORDER BY s.student_id, c.course_code
            """;

    private final ConnectionFactory connectionFactory;

    public EnrollmentQueryDao(ConnectionFactory connectionFactory) {
        this.connectionFactory = connectionFactory;
    }

    public List<EnrollmentView> findByStudentName(String keyword) throws SQLException {
        if (keyword == null || keyword.isBlank()) {
            throw new IllegalArgumentException("姓名关键词不能为空");
        }

        List<EnrollmentView> results = new ArrayList<>();
        try (Connection connection = connectionFactory.open();
             PreparedStatement statement = connection.prepareStatement(QUERY_BY_STUDENT_NAME)) {
            statement.setString(1, "%" + keyword.trim() + "%");
            try (ResultSet resultSet = statement.executeQuery()) {
                while (resultSet.next()) {
                    results.add(new EnrollmentView(
                            resultSet.getString("student_id"),
                            resultSet.getString("student_name"),
                            resultSet.getString("course_code"),
                            resultSet.getString("course_name"),
                            resultSet.getString("status")
                    ));
                }
            }
        }
        return results;
    }
}
