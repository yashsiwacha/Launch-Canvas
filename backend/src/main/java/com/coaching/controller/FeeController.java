package com.coaching.controller;

import com.coaching.model.Fee;
import com.coaching.service.FeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/fees")
public class FeeController {
    @Autowired
    private FeeService feeService;

    @PostMapping
    public ResponseEntity<Fee> createFee(@RequestBody Fee fee) {
        return ResponseEntity.ok(feeService.createFee(fee));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Fee> getFee(@PathVariable Long id) {
        return ResponseEntity.ok(feeService.getFeeById(id));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Fee>> getFeesByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(feeService.getFeesByStudent(studentId));
    }

    @GetMapping("/institute/{instituteId}")
    public ResponseEntity<List<Fee>> getFeesByInstitute(@PathVariable Long instituteId) {
        return ResponseEntity.ok(feeService.getFeesByInstitute(instituteId));
    }

    @PostMapping("/{id}/payment")
    public ResponseEntity<Fee> recordPayment(@PathVariable Long id, @RequestParam BigDecimal amount) {
        return ResponseEntity.ok(feeService.recordPayment(id, amount));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFee(@PathVariable Long id) {
        feeService.deleteFee(id);
        return ResponseEntity.noContent().build();
    }
}
