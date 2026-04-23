package com.coaching.service;

import com.coaching.model.Student;
import com.coaching.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {
    @Autowired
    private StudentRepository studentRepository;

    public Student createStudent(Student student) {
        return studentRepository.save(student);
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }

    public List<Student> getStudentsByInstitute(Long instituteId) {
        // Returns only active (non-deleted) students
        return studentRepository.findByInstituteIdAndActiveTrue(instituteId);
    }

    public Student updateStudent(Long id, Student updates) {
        Student student = getStudentById(id);
        if (updates.getFullName() != null) student.setFullName(updates.getFullName());
        if (updates.getEmail() != null) student.setEmail(updates.getEmail());
        if (updates.getPhoneNumber() != null) student.setPhoneNumber(updates.getPhoneNumber());
        if (updates.getBatch() != null) student.setBatch(updates.getBatch());
        if (updates.getCourse() != null) student.setCourse(updates.getCourse());
        if (updates.getActive() != null) student.setActive(updates.getActive());
        return studentRepository.save(student);
    }

    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        student.setActive(false);
        studentRepository.save(student);
    }
}
