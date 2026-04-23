package com.coaching.controller;

import com.coaching.model.Salary;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import com.coaching.service.SalaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/salaries")
public class SalaryController {

    @Autowired
    private SalaryService salaryService;

    @Autowired
    private UserRepository userRepository;

    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authenticated user not found"));
    }

    private void requireSalaryAccess(User user) {
        if (user.getRole() != User.UserRole.ADMIN
                && user.getRole() != User.UserRole.STAFF
                && user.getRole() != User.UserRole.ACCOUNTANT) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You do not have access to the salary system");
        }
    }

    @GetMapping
    public ResponseEntity<List<Salary>> getSalaries(Authentication auth) {
        User user = resolveUser(auth);
        requireSalaryAccess(user);
        return ResponseEntity.ok(salaryService.getSalariesByInstitute(user.getInstitute().getId()));
    }

    @PostMapping
    public ResponseEntity<Salary> createSalary(@RequestBody Salary salary, Authentication auth) {
        User user = resolveUser(auth);
        requireSalaryAccess(user);
        return ResponseEntity.ok(salaryService.createSalary(user.getInstitute().getId(), salary));
    }

    @PostMapping("/{id}/payment")
    public ResponseEntity<Salary> recordPayment(@PathVariable Long id, @RequestParam BigDecimal amount, Authentication auth) {
        User user = resolveUser(auth);
        requireSalaryAccess(user);
        return ResponseEntity.ok(salaryService.recordPayment(id, amount));
    }
}