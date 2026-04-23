package com.coaching.controller;

import com.coaching.model.Student;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import com.coaching.service.BatchTeacherService;
import com.coaching.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/students")
public class StudentController {
    @Autowired
    private StudentService studentService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BatchTeacherService batchTeacherService;

    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authenticated user not found"));
    }

    private void requireAdminOrStaff(User user) {
        if (user.getRole() != User.UserRole.ADMIN && user.getRole() != User.UserRole.STAFF) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You do not have access to manage students");
        }
    }

    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student, Authentication auth) {
        requireAdminOrStaff(resolveUser(auth));
        return ResponseEntity.ok(studentService.createStudent(student));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudent(@PathVariable Long id, Authentication auth) {
        User user = resolveUser(auth);
        Student student = studentService.getStudentById(id);

        if (!student.getInstitute().getId().equals(user.getInstitute().getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Student does not belong to your institute");
        }

        if (user.getRole() == User.UserRole.TEACHER) {
            List<String> batches = batchTeacherService.getBatchesForTeacher(user.getId());
            if (!batches.contains(student.getBatch())) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Teachers can only access students from assigned batches");
            }
        }

        return ResponseEntity.ok(student);
    }

    @GetMapping("/institute/{instituteId}")
    public ResponseEntity<List<Student>> getStudentsByInstitute(@PathVariable Long instituteId, Authentication auth) {
        User user = resolveUser(auth);
        if (!instituteId.equals(user.getInstitute().getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Institute mismatch");
        }

        List<Student> students = studentService.getStudentsByInstitute(instituteId);
        if (user.getRole() == User.UserRole.TEACHER) {
            List<String> batches = batchTeacherService.getBatchesForTeacher(user.getId());
            students = students.stream()
                    .filter(student -> batches.contains(student.getBatch()))
                    .toList();
        }

        return ResponseEntity.ok(students);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student updates, Authentication auth) {
        requireAdminOrStaff(resolveUser(auth));
        return ResponseEntity.ok(studentService.updateStudent(id, updates));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id, Authentication auth) {
        requireAdminOrStaff(resolveUser(auth));
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }
}
