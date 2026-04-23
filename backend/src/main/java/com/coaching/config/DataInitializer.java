package com.coaching.config;

import com.coaching.model.*;
import com.coaching.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.time.LocalTime;
import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {
    private final InstituteRepository instituteRepository;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final LeadRepository leadRepository;
    private final FeeRepository feeRepository;
    private final AttendanceRepository attendanceRepository;
    private final AssignmentRepository assignmentRepository;
    private final TimetableEntryRepository timetableEntryRepository;
    private final BatchTeacherRepository batchTeacherRepository;
        private final SalaryRepository salaryRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(InstituteRepository instituteRepository,
                           UserRepository userRepository,
                           StudentRepository studentRepository,
                           LeadRepository leadRepository,
                           FeeRepository feeRepository,
                           AttendanceRepository attendanceRepository,
                           AssignmentRepository assignmentRepository,
                           TimetableEntryRepository timetableEntryRepository,
                           BatchTeacherRepository batchTeacherRepository,
                           SalaryRepository salaryRepository,
                           PasswordEncoder passwordEncoder) {
        this.instituteRepository = instituteRepository;
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.leadRepository = leadRepository;
        this.feeRepository = feeRepository;
        this.attendanceRepository = attendanceRepository;
        this.assignmentRepository = assignmentRepository;
        this.timetableEntryRepository = timetableEntryRepository;
        this.batchTeacherRepository = batchTeacherRepository;
                this.salaryRepository = salaryRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) return;

        System.out.println("🌱 Initializing seed data...");

        // ── Institute ──────────────────────────────────────────────────────────
        Institute institute = Institute.builder()
                .name("Bright Future Academy")
                .description("Premium coaching center for JEE & NEET")
                .city("Bangalore")
                .state("Karnataka")
                .phoneNumber("9876543210")
                .email("admin@brightfuture.com")
                .active(true)
                .build();
        institute = instituteRepository.save(institute);

        // ── Admin User ─────────────────────────────────────────────────────────
        User adminUser = User.builder()
                .email("admin@demo.com")
                .password(passwordEncoder.encode("admin123"))
                .fullName("Neha Kapoor")
                .role(User.UserRole.ADMIN)
                .institute(institute)
                .monthlySalary(new BigDecimal("95000"))
                .active(true)
                .build();
        userRepository.save(adminUser);

        User staffUser = User.builder()
                .email("staff@demo.com")
                .password(passwordEncoder.encode("staff123"))
                .fullName("Amit Verma")
                .role(User.UserRole.STAFF)
                .institute(institute)
                .monthlySalary(new BigDecimal("32000"))
                .active(true)
                .build();
        userRepository.save(staffUser);

        User accountantUser = User.builder()
                .email("accounts@demo.com")
                .password(passwordEncoder.encode("accounts123"))
                .fullName("Kavya Menon")
                .role(User.UserRole.ACCOUNTANT)
                .institute(institute)
                .monthlySalary(new BigDecimal("38000"))
                .active(true)
                .build();
        userRepository.save(accountantUser);

        // ── Teacher Users ──────────────────────────────────────────────────────
        User teacherA = User.builder()
                .email("teacher.physics@demo.com")
                .password(passwordEncoder.encode("teacher123"))
                .fullName("Ramesh Iyer")
                .role(User.UserRole.TEACHER)
                .institute(institute)
                .monthlySalary(new BigDecimal("52000"))
                .active(true)
                .build();
        teacherA = userRepository.save(teacherA);

        User teacherB = User.builder()
                .email("teacher.maths@demo.com")
                .password(passwordEncoder.encode("teacher123"))
                .fullName("Sunita Rao")
                .role(User.UserRole.TEACHER)
                .institute(institute)
                .monthlySalary(new BigDecimal("50000"))
                .active(true)
                .build();
        teacherB = userRepository.save(teacherB);

        System.out.println("✓ Created admin + staff + accountant + 2 teachers");

        // ── Students ───────────────────────────────────────────────────────────
        String[] names  = {"Rajesh Kumar", "Priya Singh", "Arjun Patel", "Neha Gupta", "Vikram Singh"};
        String[] emails = {"rajesh@demo.com","priya@demo.com","arjun@demo.com","neha@demo.com","vikram@demo.com"};
        String[] batches = {"Batch A","Batch A","Batch B","Batch B","Batch A"};
        String[] courses = {"JEE Main","JEE Main","NEET","NEET","JEE Main"};

        Student[] students = new Student[5];
        for (int i = 0; i < 5; i++) {
            students[i] = studentRepository.save(Student.builder()
                    .fullName(names[i]).email(emails[i])
                    .phoneNumber("987654321" + i)
                    .batch(batches[i]).course(courses[i])
                    .institute(institute).active(true).build());
        }

        // ── Student Users (one login per student) ─────────────────────────────
        String[] studentLoginEmails = {
                "student.rajesh@demo.com",
                "student.priya@demo.com",
                "student.arjun@demo.com",
                "student.neha@demo.com",
                "student.vikram@demo.com"
        };
        for (int i = 0; i < students.length; i++) {
            userRepository.save(User.builder()
                    .email(studentLoginEmails[i])
                    .password(passwordEncoder.encode("student123"))
                    .fullName(students[i].getFullName())
                    .role(User.UserRole.STUDENT)
                    .institute(institute)
                    .batch(students[i].getBatch())
                    .linkedStudentId(students[i].getId())
                    .active(true)
                    .build());
        }
        System.out.println("✓ Created 5 students + 5 student logins");

        // ── Batch-Teacher Assignments ──────────────────────────────────────────
        batchTeacherRepository.save(BatchTeacher.builder()
                .teacher(teacherA).batch("Batch A").institute(institute).build());
        batchTeacherRepository.save(BatchTeacher.builder()
                .teacher(teacherA).batch("Batch B").institute(institute).build());
        batchTeacherRepository.save(BatchTeacher.builder()
                .teacher(teacherB).batch("Batch A").institute(institute).build());
        System.out.println("✓ Assigned batches to teachers");

        // ── Leads ──────────────────────────────────────────────────────────────
        String[] leadNames  = {"Ananya Sharma","Rohit Desai","Sneha Nair","Aditya Roy","Ishita Malik"};
        String[] leadEmails = {"ananya@ex.com","rohit@ex.com","sneha@ex.com","aditya@ex.com","ishita@ex.com"};
        String[] leadPhones = {"9876543220","9876543221","9876543222","9876543223","9876543224"};
        Lead.LeadStatus[] statuses = {Lead.LeadStatus.NEW,Lead.LeadStatus.CONTACTED,Lead.LeadStatus.INTERESTED,Lead.LeadStatus.FOLLOWED_UP,Lead.LeadStatus.NEW};
        String[] leadCourses = {"JEE Main","NEET","JEE Advanced","NEET","JEE Main"};
        String[] sources = {"Website","Referral","Walk-in","Website","Social Media"};
        for (int i = 0; i < 5; i++) {
            leadRepository.save(Lead.builder()
                    .fullName(leadNames[i]).phoneNumber(leadPhones[i]).email(leadEmails[i])
                    .status(statuses[i]).interestedCourse(leadCourses[i])
                    .source(sources[i]).institute(institute).build());
        }
        System.out.println("✓ Created 5 leads");

        LocalDate today = LocalDate.now();

        // ── Fees ───────────────────────────────────────────────────────────────
        for (Student s : students) {
            feeRepository.save(Fee.builder().student(s).amount(new BigDecimal("5000"))
                    .month(4).year(2026).status(Fee.FeeStatus.PENDING)
                    .paidAmount(BigDecimal.ZERO).institute(institute).build());
            feeRepository.save(Fee.builder().student(s).amount(new BigDecimal("5000"))
                    .month(3).year(2026).status(Fee.FeeStatus.PAID)
                    .paidAmount(new BigDecimal("5000"))
                    .paidAt(java.time.LocalDateTime.now()).institute(institute).build());
        }
        System.out.println("✓ Created sample fees");

        // ── Salaries ───────────────────────────────────────────────────────────
        User[] salariedUsers = {staffUser, accountantUser, teacherA, teacherB};
        LocalDate previousMonth = today.minusMonths(1);
        for (User user : salariedUsers) {
            salaryRepository.save(Salary.builder()
                    .user(user)
                    .amount(user.getMonthlySalary())
                    .month(today.getMonthValue())
                    .year(today.getYear())
                    .status(Salary.SalaryStatus.PENDING)
                    .paidAmount(BigDecimal.ZERO)
                    .remarks("Salary cycle for current month")
                    .institute(institute)
                    .build());
            salaryRepository.save(Salary.builder()
                    .user(user)
                    .amount(user.getMonthlySalary())
                    .month(previousMonth.getMonthValue())
                    .year(previousMonth.getYear())
                    .status(Salary.SalaryStatus.PAID)
                    .paidAmount(user.getMonthlySalary())
                    .paidAt(java.time.LocalDateTime.now().minusDays(25))
                    .remarks("Previous month salary paid")
                    .institute(institute)
                    .build());
        }
        System.out.println("✓ Created sample salaries");

        // ── Attendance ─────────────────────────────────────────────────────────
        for (Student s : students) {
            attendanceRepository.save(Attendance.builder()
                    .student(s).date(today).present(true).institute(institute).build());
            attendanceRepository.save(Attendance.builder()
                    .student(s).date(today.minusDays(1)).present(true).institute(institute).build());
            attendanceRepository.save(Attendance.builder()
                    .student(s).date(today.minusDays(2)).present(false).institute(institute)
                    .remarks("Absent - family function").build());
        }
        System.out.println("✓ Created attendance records");

        // ── Assignments & Notes ────────────────────────────────────────────────
        assignmentRepository.save(Assignment.builder()
                .title("Wave Optics — Chapter 10 Assignment")
                .description("Solve problems 1-20 from NCERT. Refer to the class notes for interference patterns.")
                .content("Focus on: Double slit experiment, diffraction, polarisation.\n\nFormulae to remember:\n• Path difference = nλ (constructive)\n• Path difference = (2n+1)λ/2 (destructive)")
                .fileUrl("https://drive.google.com/file/d/example-physics-ch10")
                .fileName("Wave_Optics_Ch10.pdf")
                .batch("Batch A").type(Assignment.AssignmentType.ASSIGNMENT)
                .dueDate(today.plusDays(7))
                .teacher(teacherA).institute(institute).build());

        assignmentRepository.save(Assignment.builder()
                .title("Physics Formula Sheet — Mechanics")
                .description("Complete reference notes for mechanics. Download and keep for revision.")
                .content("Kinematics:\nv = u + at\ns = ut + ½at²\nv² = u² + 2as\n\nNewton's Laws:\nF = ma\nImpulse = Ft = Δ(mv)")
                .batch("Batch A").type(Assignment.AssignmentType.NOTE)
                .teacher(teacherA).institute(institute).build());

        assignmentRepository.save(Assignment.builder()
                .title("Integration Practice Set — Weekly")
                .description("20 problems on definite and indefinite integrals. Submit by Friday.")
                .content("Topics: By substitution, by parts, partial fractions, improper integrals.")
                .batch("Batch A").type(Assignment.AssignmentType.ASSIGNMENT)
                .dueDate(today.plusDays(5))
                .teacher(teacherB).institute(institute).build());

        assignmentRepository.save(Assignment.builder()
                .title("Cell Biology — NEET Notes")
                .description("Comprehensive notes on cell structure for NEET preparation.")
                .content("Cell organelles, functions, mitosis vs meiosis. Important for NEET.")
                .batch("Batch B").type(Assignment.AssignmentType.NOTE)
                .teacher(teacherA).institute(institute).build());
        System.out.println("✓ Created sample assignments & notes");

        // ── Timetable ──────────────────────────────────────────────────────────
        Object[][] schedule = {
            {TimetableEntry.DayOfWeek.MONDAY,    "08:00","09:30","Physics",    "Batch A","Room 101",teacherA},
            {TimetableEntry.DayOfWeek.MONDAY,    "10:00","11:30","Mathematics","Batch A","Room 102",teacherB},
            {TimetableEntry.DayOfWeek.MONDAY,    "08:00","09:30","Biology",    "Batch B","Room 103",teacherA},
            {TimetableEntry.DayOfWeek.TUESDAY,   "08:00","09:30","Mathematics","Batch A","Room 101",teacherB},
            {TimetableEntry.DayOfWeek.TUESDAY,   "10:00","11:30","Physics",    "Batch A","Room 102",teacherA},
            {TimetableEntry.DayOfWeek.TUESDAY,   "08:00","09:30","Chemistry",  "Batch B","Room 103",teacherA},
            {TimetableEntry.DayOfWeek.WEDNESDAY, "08:00","09:30","Physics",    "Batch A","Room 101",teacherA},
            {TimetableEntry.DayOfWeek.WEDNESDAY, "10:00","11:30","Mathematics","Batch B","Room 102",teacherB},
            {TimetableEntry.DayOfWeek.THURSDAY,  "08:00","09:30","Mathematics","Batch A","Room 101",teacherB},
            {TimetableEntry.DayOfWeek.THURSDAY,  "10:00","11:30","Biology",    "Batch B","Room 103",teacherA},
            {TimetableEntry.DayOfWeek.FRIDAY,    "08:00","09:30","Physics",    "Batch A","Room 101",teacherA},
            {TimetableEntry.DayOfWeek.FRIDAY,    "10:00","11:30","Mathematics","Batch A","Room 102",teacherB},
            {TimetableEntry.DayOfWeek.SATURDAY,  "09:00","11:00","Doubt Session","Batch A","Hall 1",teacherA},
            {TimetableEntry.DayOfWeek.SATURDAY,  "09:00","11:00","Doubt Session","Batch B","Hall 2",teacherA},
        };
        for (Object[] row : schedule) {
            timetableEntryRepository.save(TimetableEntry.builder()
                    .dayOfWeek((TimetableEntry.DayOfWeek) row[0])
                    .startTime(LocalTime.parse((String) row[1]))
                    .endTime(LocalTime.parse((String) row[2]))
                    .subject((String) row[3])
                    .batch((String) row[4])
                    .room((String) row[5])
                    .teacher((User) row[6])
                    .institute(institute)
                    .active(true)
                    .build());
        }
        System.out.println("✓ Created timetable (14 entries)");
        System.out.println("\n✅ Seed complete!\n");
        System.out.println("  Admin    → admin@demo.com / admin123");
        System.out.println("  Staff    → staff@demo.com / staff123");
        System.out.println("  Accounts → accounts@demo.com / accounts123");
        System.out.println("  Teacher  → teacher.physics@demo.com / teacher123");
        System.out.println("  Teacher  → teacher.maths@demo.com / teacher123");
        System.out.println("  Student  → student.rajesh@demo.com / student123");
        System.out.println("  Student  → student.priya@demo.com / student123");
        System.out.println("  Student  → student.arjun@demo.com / student123");
        System.out.println("  Student  → student.neha@demo.com / student123");
        System.out.println("  Student  → student.vikram@demo.com / student123\n");
    }
}

