package com.coaching.repository;

import com.coaching.model.BatchTeacher;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BatchTeacherRepository extends JpaRepository<BatchTeacher, Long> {
    List<BatchTeacher> findByInstituteId(Long instituteId);
    List<BatchTeacher> findByTeacherId(Long teacherId);
    List<BatchTeacher> findByInstituteIdAndBatch(Long instituteId, String batch);
    Optional<BatchTeacher> findByTeacherIdAndBatchAndInstituteId(Long teacherId, String batch, Long instituteId);
    void deleteByTeacherIdAndBatchAndInstituteId(Long teacherId, String batch, Long instituteId);
}
