package com.coaching.service;

import com.coaching.model.Fee;
import com.coaching.repository.FeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class FeeService {
    @Autowired
    private FeeRepository feeRepository;

    public Fee createFee(Fee fee) {
        return feeRepository.save(fee);
    }

    public Fee getFeeById(Long id) {
        return feeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Fee not found"));
    }

    public List<Fee> getFeesByStudent(Long studentId) {
        return feeRepository.findByStudentId(studentId);
    }

    public List<Fee> getFeesByInstitute(Long instituteId) {
        return feeRepository.findByInstituteId(instituteId);
    }

    public Fee recordPayment(Long id, BigDecimal amount) {
        Fee fee = getFeeById(id);
        fee.setPaidAmount(fee.getPaidAmount().add(amount));

        if (fee.getPaidAmount().compareTo(fee.getAmount()) >= 0) {
            fee.setStatus(Fee.FeeStatus.PAID);
            fee.setPaidAt(LocalDateTime.now());
        } else if (fee.getPaidAmount().compareTo(BigDecimal.ZERO) > 0) {
            fee.setStatus(Fee.FeeStatus.PARTIAL);
        }
        return feeRepository.save(fee);
    }

    public void deleteFee(Long id) {
        feeRepository.deleteById(id);
    }
}
