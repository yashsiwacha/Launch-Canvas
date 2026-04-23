package com.coaching.controller;

import com.coaching.dto.CreateInstituteUserRequest;
import com.coaching.dto.UserSummaryDTO;
import com.coaching.model.User;
import com.coaching.repository.UserRepository;
import com.coaching.service.UserManagementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.springframework.http.HttpStatus.FORBIDDEN;
import static org.springframework.http.HttpStatus.UNAUTHORIZED;

@RestController
@RequestMapping("/users")
public class UserManagementController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserManagementService userManagementService;

    private User resolveUser(Authentication auth) {
        Long userId = (Long) auth.getPrincipal();
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(UNAUTHORIZED, "Authenticated user not found"));
    }

    private void requireAdmin(User user) {
        if (user.getRole() != User.UserRole.ADMIN) {
            throw new ResponseStatusException(FORBIDDEN, "Only admins can manage staff users");
        }
    }

    @GetMapping("/staff-members")
    public ResponseEntity<List<UserSummaryDTO>> getStaffMembers(Authentication auth) {
        User user = resolveUser(auth);
        requireAdmin(user);
        return ResponseEntity.ok(userManagementService.getInstituteStaffUsers(user.getInstitute().getId()));
    }

    @PostMapping("/staff-members")
    public ResponseEntity<UserSummaryDTO> createStaffMember(
            @RequestBody CreateInstituteUserRequest request,
            Authentication auth) {
        User user = resolveUser(auth);
        requireAdmin(user);
        return ResponseEntity.ok(userManagementService.createInstituteUser(user.getInstitute().getId(), request));
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> deactivateUser(@PathVariable Long userId, Authentication auth) {
        User user = resolveUser(auth);
        requireAdmin(user);
        userManagementService.deactivateUser(user.getInstitute().getId(), userId);
        return ResponseEntity.noContent().build();
    }
}