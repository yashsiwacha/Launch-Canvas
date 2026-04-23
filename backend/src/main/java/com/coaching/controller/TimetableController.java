package com.coaching.controller;

import com.coaching.model.TimetableEntry;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import com.coaching.service.TimetableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/timetable")
public class TimetableController {

    @Autowired
    private TimetableService timetableService;

    @Autowired
    private UserRepository userRepository;

    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    /** Get timetable (role-filtered) */
    @GetMapping
    public ResponseEntity<List<TimetableEntry>> list(
            @RequestParam(required = false) String batch,
            Authentication auth) {
        User user = resolveUser(auth);
        Long instituteId = user.getInstitute().getId();

        return switch (user.getRole()) {
            case TEACHER -> ResponseEntity.ok(timetableService.getByTeacher(user.getId()));
            case STUDENT -> {
                String b = batch != null ? batch : user.getBatch();
                yield b != null
                        ? ResponseEntity.ok(timetableService.getByBatch(instituteId, b))
                        : ResponseEntity.ok(timetableService.getByInstitute(instituteId));
            }
            default -> {
                if (batch != null) yield ResponseEntity.ok(timetableService.getByBatch(instituteId, batch));
                yield ResponseEntity.ok(timetableService.getByInstitute(instituteId));
            }
        };
    }

    /** Admin/Staff create timetable entry */
    @PostMapping
    public ResponseEntity<TimetableEntry> create(
            @RequestBody TimetableEntry request,
            Authentication auth) {
        User user = resolveUser(auth);
        return ResponseEntity.ok(timetableService.create(request, user.getInstitute().getId()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TimetableEntry> update(
            @PathVariable Long id,
            @RequestBody TimetableEntry updates) {
        return ResponseEntity.ok(timetableService.update(id, updates));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        timetableService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
