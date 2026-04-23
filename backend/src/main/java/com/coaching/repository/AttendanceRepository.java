package com.coaching.repository;

import com.coaching.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentId(Long studentId);
    Optional<Attendance> findByStudentIdAndDate(Long studentId, LocalDate date);
    List<Attendance> findByStudentIdAndDateBetween(Long studentId, LocalDate startDate, LocalDate endDate);
    List<Attendance> findByInstituteIdAndDate(Long instituteId, LocalDate date);
    List<Attendance> findByInstituteIdAndDateBetween(Long instituteId, LocalDate startDate, LocalDate endDate);

    long countByInstituteIdAndDate(Long instituteId, LocalDate date);
    long countByInstituteIdAndDateAndPresent(Long instituteId, LocalDate date, Boolean present);

    @Query("SELECT COUNT(DISTINCT a.student.id) FROM Attendance a WHERE a.institute.id = :instituteId AND a.date BETWEEN :start AND :end")
    long countDistinctStudentsInRange(@Param("instituteId") Long instituteId,
                                      @Param("start") LocalDate start,
                                      @Param("end") LocalDate end);
}
