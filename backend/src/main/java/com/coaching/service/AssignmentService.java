package com.coaching.service;

import com.coaching.model.Assignment;
import com.coaching.model.Institute;
import com.coaching.model.User;
import com.coaching.repository.AssignmentRepository;
import com.coaching.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssignmentService {

    @Autowired
    private AssignmentRepository assignmentRepository;

    @Autowired
    private UserRepository userRepository;

    public Assignment create(Assignment req, Long teacherUserId, Long instituteId) {
        User teacher = userRepository.findById(teacherUserId)
                .orElseThrow(() -> new RuntimeException("Teacher not found"));
        if (!teacher.getInstitute().getId().equals(instituteId)) {
            throw new IllegalArgumentException("Teacher does not belong to your institute");
        }
        Institute institute = new Institute();
        institute.setId(instituteId);
        req.setTeacher(teacher);
        req.setInstitute(institute);
        return assignmentRepository.save(req);
    }

    public List<Assignment> getByInstitute(Long instituteId) {
        return assignmentRepository.findByInstituteIdOrderByCreatedAtDesc(instituteId);
    }

    public List<Assignment> getByBatch(Long instituteId, String batch) {
        return assignmentRepository.findByInstituteIdAndBatchOrderByCreatedAtDesc(instituteId, batch);
    }

    public List<Assignment> getByBatchAndType(Long instituteId, String batch, Assignment.AssignmentType type) {
        return assignmentRepository.findByInstituteIdAndBatchAndTypeOrderByCreatedAtDesc(instituteId, batch, type);
    }

    public List<Assignment> getByTeacher(Long teacherId) {
        return assignmentRepository.findByTeacherIdOrderByCreatedAtDesc(teacherId);
    }

    public Assignment getById(Long id) {
        return assignmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Assignment not found: " + id));
    }

    public Assignment update(Long id, Assignment updates, Long requesterId) {
        Assignment existing = getById(id);
        if (!existing.getTeacher().getId().equals(requesterId)) {
            throw new IllegalArgumentException("You can only edit your own assignments");
        }
        if (updates.getTitle() != null) existing.setTitle(updates.getTitle());
        if (updates.getDescription() != null) existing.setDescription(updates.getDescription());
        if (updates.getContent() != null) existing.setContent(updates.getContent());
        if (updates.getFileUrl() != null) existing.setFileUrl(updates.getFileUrl());
        if (updates.getFileName() != null) existing.setFileName(updates.getFileName());
        if (updates.getDueDate() != null) existing.setDueDate(updates.getDueDate());
        return assignmentRepository.save(existing);
    }

    public void delete(Long id, Long requesterId, String requesterRole) {
        Assignment existing = getById(id);
        boolean isAdmin = "ADMIN".equals(requesterRole);
        boolean isOwner = existing.getTeacher().getId().equals(requesterId);
        if (!isAdmin && !isOwner) {
            throw new IllegalArgumentException("Not authorized to delete this assignment");
        }
        assignmentRepository.deleteById(id);
    }
}
