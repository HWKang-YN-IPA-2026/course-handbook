package edu.ynu.p1.i1;

import java.util.HashSet;
import java.util.Set;

public final class AcceptanceCheck {
    private static final EnrollmentPolicy POLICY = new EnrollmentPolicy();

    public static void main(String[] args) {
        Student active = new Student("S001", true);
        check("AC-01 normal enrollment", true,
                POLICY.decide(active, new Course("C001", true, 2, 1), Set.of()).accepted());
        check("AC-02 full course", false,
                POLICY.decide(active, new Course("C001", true, 2, 2), Set.of()).accepted());
        check("AC-03 duplicate request", false,
                POLICY.decide(active, new Course("C001", true, 2, 1), Set.of("C001")).accepted());
        check("AC-04 inactive student", false,
                POLICY.decide(new Student("S002", false), new Course("C001", true, 2, 1), new HashSet<>()).accepted());
    }

    private static void check(String name, boolean expected, boolean actual) {
        if (expected != actual) {
            throw new AssertionError(name + " expected=" + expected + " actual=" + actual);
        }
        System.out.println("PASS " + name);
    }
}

