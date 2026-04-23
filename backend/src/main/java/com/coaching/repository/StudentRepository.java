package com.coaching.repository;

import com.coaching.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByInstituteId(Long instituteId);
    // Only active (non-soft-deleted) students
    List<Student> findByInstituteIdAndActiveTrue(Long instituteId);
    int countByInstituteIdAndActiveTrue(Long instituteId);
    List<Student> findByBatch(String batch);
    List<Student> findByInstituteIdAndBatchAndActiveTrue(Long instituteId, String batch);
}
