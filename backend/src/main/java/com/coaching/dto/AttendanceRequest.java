package com.coaching.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class AttendanceRequest {

    @NotNull(message = "studentId is required")
    private Long studentId;

    @NotNull(message = "date is required")
    private LocalDate date;

    @NotNull(message = "present flag is required")
    private Boolean present;

    private String remarks;

    // Getters & setters

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public Boolean getPresent() { return present; }
    public void setPresent(Boolean present) { this.present = present; }

    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
}
