package com.coaching.service;

import com.coaching.dto.CreateInstituteUserRequest;
import com.coaching.dto.UserSummaryDTO;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class UserManagementService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<UserSummaryDTO> getInstituteStaffUsers(Long instituteId) {
        return userRepository.findByInstituteIdAndActiveTrue(instituteId).stream()
                .filter(user -> user.getRole() != User.UserRole.STUDENT)
                .map(this::toSummary)
                .toList();
    }

    public UserSummaryDTO createInstituteUser(Long instituteId, CreateInstituteUserRequest request) {
        if (request.getFullName() == null || request.getFullName().isBlank()) {
            throw new IllegalArgumentException("Full name is required");
        }
        if (request.getEmail() == null || request.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required");
        }
        if (request.getPassword() == null || request.getPassword().length() < 6) {
            throw new IllegalArgumentException("Password must be at least 6 characters");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }

        User.UserRole role;
        try {
            role = User.UserRole.valueOf((request.getRole() == null ? "STAFF" : request.getRole()).toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException("Invalid role");
        }

        if (role == User.UserRole.ADMIN || role == User.UserRole.STUDENT) {
            throw new IllegalArgumentException("Only staff, teacher, or accountant users can be created here");
        }

        User creatorInstituteRef = new User();
        creatorInstituteRef.setId(instituteId);

        User user = User.builder()
                .fullName(request.getFullName().trim())
                .email(request.getEmail().trim().toLowerCase())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(role)
                .institute(com.coaching.model.Institute.builder().id(instituteId).build())
            .monthlySalary(request.getMonthlySalary() != null ? request.getMonthlySalary() : BigDecimal.ZERO)
                .active(true)
                .build();

        return toSummary(userRepository.save(user));
    }

    public void deactivateUser(Long instituteId, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getInstitute().getId().equals(instituteId)) {
            throw new IllegalArgumentException("User does not belong to this institute");
        }
        if (user.getRole() == User.UserRole.ADMIN) {
            throw new IllegalArgumentException("Admin users cannot be removed from this screen");
        }

        user.setActive(false);
        userRepository.save(user);
    }

    private UserSummaryDTO toSummary(User user) {
        return UserSummaryDTO.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .active(user.getActive())
                .monthlySalary(user.getMonthlySalary())
                .build();
    }
}