package com.coaching.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class CreateInstituteUserRequest {
    private String fullName;
    private String email;
    private String password;
    private String role;
    private BigDecimal monthlySalary;
}