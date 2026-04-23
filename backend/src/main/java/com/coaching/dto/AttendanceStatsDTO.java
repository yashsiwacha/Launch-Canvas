package com.coaching.dto;

public class AttendanceStatsDTO {
    private int total;
    private int present;
    private int absent;
    private int notMarked;
    private double attendancePercentage;

    public AttendanceStatsDTO(int total, int present) {
        this.total = total;
        this.present = present;
        this.absent = total - present;
        this.notMarked = 0;
        this.attendancePercentage = total > 0 ? Math.round((present * 100.0 / total) * 10.0) / 10.0 : 0.0;
    }

    public int getTotal() { return total; }
    public int getPresent() { return present; }
    public int getAbsent() { return absent; }
    public int getNotMarked() { return notMarked; }
    public double getAttendancePercentage() { return attendancePercentage; }

    public void setNotMarked(int notMarked) {
        this.notMarked = notMarked;
        this.absent = total - present - notMarked;
    }
}
