package com.coaching.service;

import com.coaching.dto.AttendanceRequest;
import com.coaching.dto.AttendanceStatsDTO;
import com.coaching.model.Attendance;
import com.coaching.model.Institute;
import com.coaching.model.Student;
import com.coaching.repository.AttendanceRepository;
import com.coaching.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private StudentRepository studentRepository;

    /**
     * Upsert-style mark: if a record for (studentId, date) already exists, update it;
     * otherwise create a new record. Accepts a validated DTO.
     */
    public @NonNull Attendance markAttendance(@NonNull AttendanceRequest req, @NonNull Long instituteId) {
        Long studentId = req.getStudentId();
        LocalDate date = req.getDate();

        // Validate student belongs to this institute
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found: " + studentId));
        if (!student.getInstitute().getId().equals(instituteId)) {
            throw new IllegalArgumentException("Student does not belong to your institute");
        }

        Attendance existing = attendanceRepository.findByStudentIdAndDate(studentId, date)
                .orElse(null);

        if (existing != null) {
            existing.setPresent(req.getPresent());
            if (req.getRemarks() != null) existing.setRemarks(req.getRemarks());
            return attendanceRepository.save(existing);
        }

        Institute institute = new Institute();
        institute.setId(instituteId);

        Attendance newRecord = Attendance.builder()
                .student(student)
                .date(date)
                .present(req.getPresent())
                .remarks(req.getRemarks())
                .institute(institute)
                .build();

        return attendanceRepository.save(newRecord);
    }

    public @NonNull Attendance updateAttendance(@NonNull Long id, @NonNull Attendance updates) {
        Attendance attendance = getAttendanceById(id);
        if (updates.getPresent() != null) attendance.setPresent(updates.getPresent());
        if (updates.getRemarks() != null) attendance.setRemarks(updates.getRemarks());
        return attendanceRepository.save(attendance);
    }

    public @NonNull Attendance getAttendanceById(@NonNull Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance record not found: " + id));
    }

    public List<Attendance> getAttendanceByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    public List<Attendance> getAttendanceByStudentAndDateRange(Long studentId, LocalDate startDate, LocalDate endDate) {
        if (endDate.isBefore(startDate)) {
            throw new IllegalArgumentException("endDate must not be before startDate");
        }
        return attendanceRepository.findByStudentIdAndDateBetween(studentId, startDate, endDate);
    }

    public List<Attendance> getDailyAttendance(Long instituteId, LocalDate date) {
        return attendanceRepository.findByInstituteIdAndDate(instituteId, date);
    }

    public AttendanceStatsDTO getStats(Long instituteId, LocalDate date, int totalActiveStudents) {
        long markedPresent = attendanceRepository.countByInstituteIdAndDateAndPresent(instituteId, date, true);
        long totalMarked = attendanceRepository.countByInstituteIdAndDate(instituteId, date);
        AttendanceStatsDTO stats = new AttendanceStatsDTO(totalActiveStudents, (int) markedPresent);
        stats.setNotMarked(totalActiveStudents - (int) totalMarked);
        return stats;
    }

    public void deleteAttendance(@NonNull Long id) {
        if (!attendanceRepository.existsById(id)) {
            throw new RuntimeException("Attendance record not found: " + id);
        }
        attendanceRepository.deleteById(id);
    }
}
