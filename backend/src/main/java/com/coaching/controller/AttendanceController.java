package com.coaching.controller;

import com.coaching.dto.AttendanceRequest;
import com.coaching.dto.AttendanceStatsDTO;
import com.coaching.model.Attendance;
import com.coaching.model.User;
import com.coaching.repository.StudentRepository;
import com.coaching.repository.UserRepository;
import com.coaching.service.AttendanceService;
import com.coaching.service.BatchTeacherService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private BatchTeacherService batchTeacherService;

    // ── Resolve the authenticated user's instituteId ──────────────────────────
    private Long resolveInstituteId(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Authenticated user not found"));
        return user.getInstitute().getId();
    }

    // ── Resolve the full authenticated User object ─────────────────────────────
    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Authenticated user not found"));
    }

    // ── Mark / upsert attendance (POST) ───────────────────────────────────────
    @PostMapping
    public ResponseEntity<Attendance> markAttendance(
            @Valid @RequestBody AttendanceRequest request,
            Authentication auth) {
        Long instituteId = resolveInstituteId(auth);
        return ResponseEntity.ok(attendanceService.markAttendance(request, instituteId));
    }

    // ── Get single record by id ────────────────────────────────────────────────
    @GetMapping("/{id}")
    public ResponseEntity<Attendance> getAttendance(@PathVariable Long id) {
        return ResponseEntity.ok(attendanceService.getAttendanceById(id));
    }

    // ── Get all records for a student ─────────────────────────────────────────
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Attendance>> getAttendanceByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(attendanceService.getAttendanceByStudent(studentId));
    }

    // ── Get records for a student within a date range ─────────────────────────
    @GetMapping("/student/{studentId}/range")
    public ResponseEntity<List<Attendance>> getAttendanceByRange(
            @PathVariable Long studentId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {
        return ResponseEntity.ok(
                attendanceService.getAttendanceByStudentAndDateRange(studentId, startDate, endDate));
    }

    // ── Get all attendance records for a specific institute + date ────────────
    @GetMapping("/institute/{instituteId}/date/{date}")
    public ResponseEntity<List<Attendance>> getDailyAttendance(
            @PathVariable Long instituteId,
            @PathVariable LocalDate date) {
        return ResponseEntity.ok(attendanceService.getDailyAttendance(instituteId, date));
    }

    // ── Get daily attendance using JWT-resolved institute ─────────────────────
    @GetMapping("/date/{date}")
    public ResponseEntity<List<Attendance>> getMyDailyAttendance(
            @PathVariable LocalDate date,
            Authentication auth) {
        User user = resolveUser(auth);
        Long instituteId = user.getInstitute().getId();

        return switch (user.getRole()) {
            case TEACHER -> {
                // Return only students in teacher's assigned batches
                List<String> batches = batchTeacherService.getBatchesForTeacher(user.getId());
                List<Attendance> all = attendanceService.getDailyAttendance(instituteId, date);
                List<Attendance> filtered = all.stream()
                        .filter(a -> a.getStudent() != null && batches.contains(a.getStudent().getBatch()))
                        .toList();
                yield ResponseEntity.ok(filtered);
            }
            case STUDENT -> {
                // Return only this student's attendance (by linkedStudentId or email match)
                List<Attendance> all = attendanceService.getDailyAttendance(instituteId, date);
                List<Attendance> filtered = new ArrayList<>();
                if (user.getLinkedStudentId() != null) {
                    filtered = all.stream()
                            .filter(a -> a.getStudent() != null &&
                                    user.getLinkedStudentId().equals(a.getStudent().getId()))
                            .toList();
                }
                yield ResponseEntity.ok(filtered);
            }
            default -> ResponseEntity.ok(attendanceService.getDailyAttendance(instituteId, date));
        };
    }

    // ── Student's own attendance history ──────────────────────────────────────
    @GetMapping("/my-history")
    public ResponseEntity<List<Attendance>> myHistory(
            @RequestParam(required = false) String startDate,
            @RequestParam(required = false) String endDate,
            Authentication auth) {
        User user = resolveUser(auth);
        if (user.getLinkedStudentId() == null) {
            return ResponseEntity.ok(List.of());
        }
        LocalDate start = startDate != null ? LocalDate.parse(startDate) : LocalDate.now().minusDays(30);
        LocalDate end = endDate != null ? LocalDate.parse(endDate) : LocalDate.now();
        return ResponseEntity.ok(
                attendanceService.getAttendanceByStudentAndDateRange(user.getLinkedStudentId(), start, end));
    }

    // ── Attendance stats for a date ────────────────────────────────────────────
    @GetMapping("/stats")
    public ResponseEntity<AttendanceStatsDTO> getStats(
            @RequestParam(required = false) String date,
            Authentication auth) {
        Long instituteId = resolveInstituteId(auth);
        LocalDate targetDate = date != null ? LocalDate.parse(date) : LocalDate.now();
        int totalActive = studentRepository.countByInstituteIdAndActiveTrue(instituteId);
        return ResponseEntity.ok(attendanceService.getStats(instituteId, targetDate, totalActive));
    }

    // ── Update existing record ─────────────────────────────────────────────────
    @PutMapping("/{id}")
    public ResponseEntity<Attendance> updateAttendance(
            @PathVariable Long id,
            @RequestBody Attendance updates) {
        return ResponseEntity.ok(attendanceService.updateAttendance(id, updates));
    }

    // ── Delete record ──────────────────────────────────────────────────────────
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAttendance(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
        return ResponseEntity.noContent().build();
    }
}
