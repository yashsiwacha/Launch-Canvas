package com.coaching.repository;

import com.coaching.model.TimetableEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TimetableEntryRepository extends JpaRepository<TimetableEntry, Long> {
    List<TimetableEntry> findByInstituteIdAndActiveTrueOrderByDayOfWeekAscStartTimeAsc(Long instituteId);
    List<TimetableEntry> findByInstituteIdAndBatchAndActiveTrueOrderByDayOfWeekAscStartTimeAsc(Long instituteId, String batch);
    List<TimetableEntry> findByTeacherIdAndActiveTrueOrderByDayOfWeekAscStartTimeAsc(Long teacherId);
}
