package com.coaching.service;

import com.coaching.model.Institute;
import com.coaching.model.Salary;
import com.coaching.model.User;
import com.coaching.repository.SalaryRepository;
import com.coaching.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class SalaryService {

    @Autowired
    private SalaryRepository salaryRepository;

    @Autowired
    private UserRepository userRepository;

    public Salary createSalary(Long instituteId, Salary salary) {
        if (salary.getUser() == null || salary.getUser().getId() == null) {
            throw new IllegalArgumentException("Staff user is required");
        }
        if (salary.getAmount() == null || salary.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Salary amount must be greater than zero");
        }

        User user = userRepository.findById(salary.getUser().getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getInstitute().getId().equals(instituteId)) {
            throw new IllegalArgumentException("User does not belong to this institute");
        }
        if (user.getRole() == User.UserRole.ADMIN || user.getRole() == User.UserRole.STUDENT) {
            throw new IllegalArgumentException("Salary can only be created for teachers and staff members");
        }

        return salaryRepository.findByUserIdAndMonthAndYearAndInstituteId(
                        user.getId(), salary.getMonth(), salary.getYear(), instituteId)
                .orElseGet(() -> {
                    salary.setUser(user);
                    salary.setStatus(Salary.SalaryStatus.PENDING);
                    if (salary.getPaidAmount() == null) {
                        salary.setPaidAmount(BigDecimal.ZERO);
                    }
                    salary.setInstitute(Institute.builder().id(instituteId).build());
                    return salaryRepository.save(salary);
                });
    }

    public List<Salary> getSalariesByInstitute(Long instituteId) {
        return salaryRepository.findByInstituteIdOrderByYearDescMonthDescIdDesc(instituteId);
    }

    public Salary getSalaryById(Long id) {
        return salaryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Salary record not found"));
    }

    public Salary recordPayment(Long id, BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Payment amount must be greater than zero");
        }
        Salary salary = getSalaryById(id);
        salary.setPaidAmount(salary.getPaidAmount().add(amount));

        if (salary.getPaidAmount().compareTo(salary.getAmount()) >= 0) {
            salary.setStatus(Salary.SalaryStatus.PAID);
            salary.setPaidAt(LocalDateTime.now());
        } else if (salary.getPaidAmount().compareTo(BigDecimal.ZERO) > 0) {
            salary.setStatus(Salary.SalaryStatus.PARTIAL);
        }

        return salaryRepository.save(salary);
    }
}