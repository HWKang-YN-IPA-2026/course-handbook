package edu.ynu.course;

import java.util.List;

public final class Main {
    private Main() {
    }

    public static void main(String[] args) {
        StudentService service = sampleService();

        System.out.println("按学号查询：");
        service.search("20260001").forEach(System.out::println);

        System.out.println("\n按姓名片段查询：");
        service.search("小").forEach(System.out::println);

        System.out.println("\n查询不存在的学生：");
        System.out.println("结果数量：" + service.search("99999999").size());
    }

    static StudentService sampleService() {
        return new StudentService(List.of(
                new Student("20260001", "王小明"),
                new Student("20260002", "李小红"),
                new Student("20260003", "张伟")
        ));
    }
}
