package com.coaching.controller;

import com.coaching.model.BatchTeacher;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import com.coaching.service.BatchTeacherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/batch-teachers")
public class BatchTeacherController {

    @Autowired
    private BatchTeacherService batchTeacherService;

    @Autowired
    private UserRepository userRepository;

    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    /** Admin: get all batch-teacher assignments for institute */
    @GetMapping
    public ResponseEntity<List<BatchTeacher>> list(Authentication auth) {
        User user = resolveUser(auth);
        return ResponseEntity.ok(batchTeacherService.getByInstitute(user.getInstitute().getId()));
    }

    /** Teacher: get own assigned batches */
    @GetMapping("/my-batches")
    public ResponseEntity<List<String>> myBatches(Authentication auth) {
        User user = resolveUser(auth);
        return ResponseEntity.ok(batchTeacherService.getBatchesForTeacher(user.getId()));
    }

    /** Admin: list all teachers */
    @GetMapping("/teachers")
    public ResponseEntity<List<User>> getTeachers(Authentication auth) {
        User user = resolveUser(auth);
        List<User> teachers = userRepository.findByInstituteIdAndRoleAndActiveTrue(
                user.getInstitute().getId(), User.UserRole.TEACHER);
        // Remove password from response
        teachers.forEach(t -> t.setPassword(null));
        return ResponseEntity.ok(teachers);
    }

    /** Admin: assign a teacher to a batch */
    @PostMapping("/assign")
    public ResponseEntity<BatchTeacher> assign(
            @RequestBody Map<String, Object> body,
            Authentication auth) {
        User admin = resolveUser(auth);
        Long teacherId = Long.parseLong(body.get("teacherId").toString());
        String batch = body.get("batch").toString();
        return ResponseEntity.ok(
                batchTeacherService.assign(teacherId, batch, admin.getInstitute().getId()));
    }

    /** Admin: remove a teacher from a batch */
    @DeleteMapping("/unassign")
    public ResponseEntity<Void> unassign(
            @RequestParam Long teacherId,
            @RequestParam String batch,
            Authentication auth) {
        User admin = resolveUser(auth);
        batchTeacherService.unassign(teacherId, batch, admin.getInstitute().getId());
        return ResponseEntity.noContent().build();
    }
}
