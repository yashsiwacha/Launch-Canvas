package com.coaching.service;

import com.coaching.model.BatchTeacher;
import com.coaching.model.Institute;
import com.coaching.model.User;
import com.coaching.repository.BatchTeacherRepository;
import com.coaching.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BatchTeacherService {

    @Autowired
    private BatchTeacherRepository batchTeacherRepository;

    @Autowired
    private UserRepository userRepository;

    public BatchTeacher assign(Long teacherId, String batch, Long instituteId) {
        User teacher = userRepository.findById(teacherId)
                .orElseThrow(() -> new RuntimeException("Teacher not found: " + teacherId));
        if (!teacher.getInstitute().getId().equals(instituteId)) {
            throw new IllegalArgumentException("Teacher does not belong to this institute");
        }
        if (teacher.getRole() != User.UserRole.TEACHER) {
            throw new IllegalArgumentException("User is not a teacher");
        }
        // Idempotent — return existing if already assigned
        return batchTeacherRepository.findByTeacherIdAndBatchAndInstituteId(teacherId, batch, instituteId)
                .orElseGet(() -> {
                    Institute institute = new Institute();
                    institute.setId(instituteId);
                    BatchTeacher bt = BatchTeacher.builder()
                            .teacher(teacher)
                            .batch(batch)
                            .institute(institute)
                            .build();
                    return batchTeacherRepository.save(bt);
                });
    }

    @Transactional
    public void unassign(Long teacherId, String batch, Long instituteId) {
        batchTeacherRepository.deleteByTeacherIdAndBatchAndInstituteId(teacherId, batch, instituteId);
    }

    public List<BatchTeacher> getByInstitute(Long instituteId) {
        return batchTeacherRepository.findByInstituteId(instituteId);
    }

    public List<String> getBatchesForTeacher(Long teacherId) {
        return batchTeacherRepository.findByTeacherId(teacherId)
                .stream()
                .map(bt -> bt.getBatch())
                .collect(Collectors.toList());
    }

    public List<User> getTeachersForBatch(Long instituteId, String batch) {
        return batchTeacherRepository.findByInstituteIdAndBatch(instituteId, batch)
                .stream()
                .map(bt -> bt.getTeacher())
                .collect(Collectors.toList());
    }
}
