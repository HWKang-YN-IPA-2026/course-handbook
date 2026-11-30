package edu.ynu.course;

public final class AcceptanceCheck {
    private AcceptanceCheck() {
    }

    public static void main(String[] args) {
        StudentService service = Main.sampleService();

        assert service.search("20260001").size() == 1 : "AC1失败：完整学号查询";
        assert service.search("小").size() == 2 : "AC2失败：姓名片段查询";
        assert service.search("99999999").isEmpty() : "AC3失败：无结果查询";

        boolean rejectedBlank = false;
        try {
            service.search("   ");
        } catch (IllegalArgumentException expected) {
            rejectedBlank = true;
        }
        assert rejectedBlank : "AC4失败：空白查询条件必须被拒绝";

        System.out.println("AC1至AC4全部通过");
    }
}
