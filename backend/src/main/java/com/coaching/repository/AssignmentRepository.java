package com.coaching.repository;

import com.coaching.model.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByInstituteIdOrderByCreatedAtDesc(Long instituteId);
    List<Assignment> findByInstituteIdAndBatchOrderByCreatedAtDesc(Long instituteId, String batch);
    List<Assignment> findByInstituteIdAndTypeOrderByCreatedAtDesc(Long instituteId, Assignment.AssignmentType type);
    List<Assignment> findByTeacherIdOrderByCreatedAtDesc(Long teacherId);
    List<Assignment> findByInstituteIdAndBatchAndTypeOrderByCreatedAtDesc(Long instituteId, String batch, Assignment.AssignmentType type);
}
