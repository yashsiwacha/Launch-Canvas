package com.coaching.config;

import com.coaching.model.*;
import com.coaching.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {
    private final InstituteRepository instituteRepository;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final LeadRepository leadRepository;
    private final FeeRepository feeRepository;
    private final AttendanceRepository attendanceRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(InstituteRepository instituteRepository,
                           UserRepository userRepository,
                           StudentRepository studentRepository,
                           LeadRepository leadRepository,
                           FeeRepository feeRepository,
                           AttendanceRepository attendanceRepository,
                           PasswordEncoder passwordEncoder) {
        this.instituteRepository = instituteRepository;
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.leadRepository = leadRepository;
        this.feeRepository = feeRepository;
        this.attendanceRepository = attendanceRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Only initialize if no users exist
        if (userRepository.count() > 0) {
            return;
        }

        System.out.println("🌱 Initializing seed data...");

        // Create demo institute
        Institute institute = Institute.builder()
                .name("Demo Coaching Institute")
                .description("Premium coaching center")
                .city("Bangalore")
                .state("Karnataka")
                .phoneNumber("9876543210")
                .email("demo@coaching.com")
                .active(true)
                .build();
        institute = instituteRepository.save(institute);
        System.out.println("✓ Created institute");

        // Create demo admin user (password: admin123)
        User adminUser = User.builder()
                .email("admin@demo.com")
                .password(passwordEncoder.encode("admin123"))
                .fullName("Admin User")
                .role(User.UserRole.ADMIN)
                .institute(institute)
                .active(true)
                .build();
        userRepository.save(adminUser);
        System.out.println("✓ Created demo user (admin@demo.com / admin123)");

        // Create sample students
        String[] studentNames = {"Rajesh Kumar", "Priya Singh", "Arjun Patel", "Neha Gupta", "Vikram Singh"};
        String[] studentEmails = {"rajesh@demo.com", "priya@demo.com", "arjun@demo.com", "neha@demo.com", "vikram@demo.com"};
        String[] batches = {"Batch A", "Batch A", "Batch B", "Batch B", "Batch A"};
        String[] courses = {"JEE Main", "JEE Main", "NEET", "NEET", "JEE Main"};

        Student[] students = new Student[5];
        for (int i = 0; i < 5; i++) {
            Student student = Student.builder()
                    .fullName(studentNames[i])
                    .email(studentEmails[i])
                    .phoneNumber("987654321" + i)
                    .batch(batches[i])
                    .course(courses[i])
                    .institute(institute)
                    .active(true)
                    .build();
            students[i] = studentRepository.save(student);
        }
        System.out.println("✓ Created 5 sample students");

        // Create sample leads
        String[] leadNames = {"Ananya Sharma", "Rohit Desai", "Sneha Nair", "Aditya Roy", "Ishita Malik"};
        String[] leadEmails = {"ananya@example.com", "rohit@example.com", "sneha@example.com", "aditya@example.com", "ishita@example.com"};
        String[] leadPhones = {"9876543220", "9876543221", "9876543222", "9876543223", "9876543224"};
        Lead.LeadStatus[] statuses = {Lead.LeadStatus.NEW, Lead.LeadStatus.CONTACTED, Lead.LeadStatus.INTERESTED, Lead.LeadStatus.FOLLOWED_UP, Lead.LeadStatus.NEW};
        String[] courses_lead = {"JEE Main", "NEET", "JEE Advanced", "NEET", "JEE Main"};
        String[] sources = {"Website", "Referral", "Walk-in", "Website", "Social Media"};

        for (int i = 0; i < 5; i++) {
            Lead lead = Lead.builder()
                    .fullName(leadNames[i])
                    .phoneNumber(leadPhones[i])
                    .email(leadEmails[i])
                    .status(statuses[i])
                    .interestedCourse(courses_lead[i])
                    .source(sources[i])
                    .institute(institute)
                    .build();
            leadRepository.save(lead);
        }
        System.out.println("✓ Created 5 sample leads");

        // Create sample fees
        for (Student student : students) {
            // April 2026 pending fee
            Fee pendingFee = Fee.builder()
                    .student(student)
                    .amount(new BigDecimal("5000"))
                    .month(4)
                    .year(2026)
                    .status(Fee.FeeStatus.PENDING)
                    .paidAmount(BigDecimal.ZERO)
                    .institute(institute)
                    .build();
            feeRepository.save(pendingFee);

            // March 2026 paid fee
            Fee paidFee = Fee.builder()
                    .student(student)
                    .amount(new BigDecimal("5000"))
                    .month(3)
                    .year(2026)
                    .status(Fee.FeeStatus.PAID)
                    .paidAmount(new BigDecimal("5000"))
                    .paidAt(java.time.LocalDateTime.now())
                    .institute(institute)
                    .build();
            feeRepository.save(paidFee);
        }
        System.out.println("✓ Created sample fees");

        // Create sample attendance
        LocalDate today = LocalDate.now();
        for (Student student : students) {
            // Today's attendance
            Attendance attendance = Attendance.builder()
                    .student(student)
                    .date(today)
                    .present(true)
                    .institute(institute)
                    .build();
            attendanceRepository.save(attendance);

            // Yesterday's attendance
            Attendance yesterdayAttendance = Attendance.builder()
                    .student(student)
                    .date(today.minusDays(1))
                    .present(true)
                    .institute(institute)
                    .build();
            attendanceRepository.save(yesterdayAttendance);
        }
        System.out.println("✓ Created sample attendance records");
        System.out.println("✅ Seed data initialization complete!\n");
    }
}
