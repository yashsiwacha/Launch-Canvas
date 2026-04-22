package com.coaching.service;

import com.coaching.model.Attendance;
import com.coaching.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {
    @Autowired
    private AttendanceRepository attendanceRepository;

    public @NonNull Attendance markAttendance(@NonNull Attendance attendance) {
        Long studentId = attendance.getStudent().getId();
        LocalDate date = attendance.getDate();

        Attendance existing = attendanceRepository.findByStudentIdAndDate(studentId, date)
                .orElse(null);

        if (existing != null) {
            existing.setPresent(attendance.getPresent());
            if (attendance.getRemarks() != null) {
                existing.setRemarks(attendance.getRemarks());
            }
            return attendanceRepository.save(existing);
        }

        return attendanceRepository.save(attendance);
    }

    public @NonNull Attendance updateAttendance(@NonNull Long id, @NonNull Attendance updates) {
        Attendance attendance = getAttendanceById(id);
        if (updates.getPresent() != null) attendance.setPresent(updates.getPresent());
        if (updates.getRemarks() != null) attendance.setRemarks(updates.getRemarks());
        return attendanceRepository.save(attendance);
    }

    public @NonNull Attendance getAttendanceById(@NonNull Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance not found"));
    }

    public List<Attendance> getAttendanceByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    public List<Attendance> getAttendanceByStudentAndDateRange(Long studentId, LocalDate startDate, LocalDate endDate) {
        return attendanceRepository.findByStudentIdAndDateBetween(studentId, startDate, endDate);
    }

    public List<Attendance> getDailyAttendance(Long instituteId, LocalDate date) {
        return attendanceRepository.findByInstituteIdAndDate(instituteId, date);
    }

    public void deleteAttendance(@NonNull Long id) {
        attendanceRepository.deleteById(id);
    }
}
