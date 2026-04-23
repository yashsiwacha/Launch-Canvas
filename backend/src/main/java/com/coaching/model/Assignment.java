package com.coaching.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "assignments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Assignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    /** Text content (notes, instructions). */
    @Column(columnDefinition = "TEXT")
    private String content;

    /** Optional external file link (Google Drive, etc.) */
    private String fileUrl;

    /** Filename for display (e.g. "Chapter5.pdf") */
    private String fileName;

    @Column(nullable = false)
    private String batch;

    /** ASSIGNMENT or NOTE */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AssignmentType type;

    private LocalDate dueDate;

    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "institute", "password"})
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_id", nullable = false)
    private User teacher;

    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "institute_id", nullable = false)
    private Institute institute;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) this.createdAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public enum AssignmentType {
        ASSIGNMENT, NOTE
    }
}
