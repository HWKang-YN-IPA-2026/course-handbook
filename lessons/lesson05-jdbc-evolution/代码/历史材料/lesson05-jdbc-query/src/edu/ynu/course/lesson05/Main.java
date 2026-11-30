package edu.ynu.course.lesson05;

public final class Main {
    private Main() {}

    public static void main(String[] args) {
        try {
            var service = new EnrollmentService(new ConnectionFactory(DbConfig.load()));
            long classId = args.length > 0 ? Long.parseLong(args[0]) : 1L;
            EnrollmentOutcome result = service.enroll("KUST0001", classId);
            System.out.println(result.code() + "：" + result.message());
        } catch (Exception e) {
            System.err.println("选课失败：" + e.getMessage());
            System.err.println("请检查数据库脚本、教学班编号、驱动JAR和连接配置");
        }
    }
}
