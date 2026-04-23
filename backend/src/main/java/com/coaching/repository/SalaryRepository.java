package com.coaching.repository;

import com.coaching.model.Salary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SalaryRepository extends JpaRepository<Salary, Long> {
    List<Salary> findByInstituteIdOrderByYearDescMonthDescIdDesc(Long instituteId);
    Optional<Salary> findByUserIdAndMonthAndYearAndInstituteId(Long userId, Integer month, Integer year, Long instituteId);
}