package com.coaching.controller;

import com.coaching.model.Fee;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import com.coaching.service.FeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/fees")
public class FeeController {
    @Autowired
    private FeeService feeService;

    @Autowired
    private UserRepository userRepository;

    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authenticated user not found"));
    }

    private void requireFeeAccess(User user) {
        if (user.getRole() != User.UserRole.ADMIN
                && user.getRole() != User.UserRole.STAFF
                && user.getRole() != User.UserRole.ACCOUNTANT) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You do not have access to the fee system");
        }
    }

    @PostMapping
    public ResponseEntity<Fee> createFee(@RequestBody Fee fee, Authentication auth) {
        requireFeeAccess(resolveUser(auth));
        return ResponseEntity.ok(feeService.createFee(fee));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Fee> getFee(@PathVariable Long id, Authentication auth) {
        requireFeeAccess(resolveUser(auth));
        return ResponseEntity.ok(feeService.getFeeById(id));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Fee>> getFeesByStudent(@PathVariable Long studentId, Authentication auth) {
        requireFeeAccess(resolveUser(auth));
        return ResponseEntity.ok(feeService.getFeesByStudent(studentId));
    }

    @GetMapping("/institute/{instituteId}")
    public ResponseEntity<List<Fee>> getFeesByInstitute(@PathVariable Long instituteId, Authentication auth) {
        User user = resolveUser(auth);
        requireFeeAccess(user);
        if (!instituteId.equals(user.getInstitute().getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Institute mismatch");
        }
        return ResponseEntity.ok(feeService.getFeesByInstitute(instituteId));
    }

    @PostMapping("/{id}/payment")
    public ResponseEntity<Fee> recordPayment(@PathVariable Long id, @RequestParam BigDecimal amount, Authentication auth) {
        requireFeeAccess(resolveUser(auth));
        return ResponseEntity.ok(feeService.recordPayment(id, amount));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFee(@PathVariable Long id, Authentication auth) {
        requireFeeAccess(resolveUser(auth));
        feeService.deleteFee(id);
        return ResponseEntity.noContent().build();
    }
}
