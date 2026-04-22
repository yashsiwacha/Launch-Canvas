package com.coaching.repository;

import com.coaching.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByInstituteId(Long instituteId);
    List<Student> findByBatch(String batch);
}
