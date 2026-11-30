package edu.ynu.p1.i1;

public record Course(String code, boolean open, int capacity, int enrolled) {
    public boolean hasSeat() {
        return enrolled < capacity;
    }
}

