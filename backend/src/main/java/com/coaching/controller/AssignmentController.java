package com.coaching.controller;

import com.coaching.model.Assignment;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import com.coaching.service.AssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/assignments")
public class AssignmentController {

    @Autowired
    private AssignmentService assignmentService;

    @Autowired
    private UserRepository userRepository;

    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    /** Teacher/Admin creates an assignment or note */
    @PostMapping
    public ResponseEntity<Assignment> create(
            @RequestBody Assignment request,
            Authentication auth) {
        User user = resolveUser(auth);
        return ResponseEntity.ok(
                assignmentService.create(request, user.getId(), user.getInstitute().getId()));
    }

    /** All roles: list assignments for the institute (optionally filter by batch/type) */
    @GetMapping
    public ResponseEntity<List<Assignment>> list(
            @RequestParam(required = false) String batch,
            @RequestParam(required = false) String type,
            Authentication auth) {
        User user = resolveUser(auth);
        Long instituteId = user.getInstitute().getId();

        // STUDENT: auto-filter to their own batch
        String effectiveBatch = batch;
        if (user.getRole() == User.UserRole.STUDENT && effectiveBatch == null) {
            effectiveBatch = user.getBatch();
        }
        // TEACHER: show only their own uploads by default (unless batch is specified)
        if (user.getRole() == User.UserRole.TEACHER && effectiveBatch == null && batch == null) {
            return ResponseEntity.ok(assignmentService.getByTeacher(user.getId()));
        }

        if (effectiveBatch != null && type != null) {
            return ResponseEntity.ok(assignmentService.getByBatchAndType(
                    instituteId, effectiveBatch, Assignment.AssignmentType.valueOf(type)));
        }
        if (effectiveBatch != null) {
            return ResponseEntity.ok(assignmentService.getByBatch(instituteId, effectiveBatch));
        }
        return ResponseEntity.ok(assignmentService.getByInstitute(instituteId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Assignment> getById(@PathVariable Long id) {
        return ResponseEntity.ok(assignmentService.getById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Assignment> update(
            @PathVariable Long id,
            @RequestBody Assignment updates,
            Authentication auth) {
        User user = resolveUser(auth);
        return ResponseEntity.ok(assignmentService.update(id, updates, user.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(
            @PathVariable Long id,
            Authentication auth) {
        User user = resolveUser(auth);
        assignmentService.delete(id, user.getId(), user.getRole().toString());
        return ResponseEntity.noContent().build();
    }
}
