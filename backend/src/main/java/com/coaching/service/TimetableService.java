package com.coaching.service;

import com.coaching.model.Institute;
import com.coaching.model.TimetableEntry;
import com.coaching.model.User;
import com.coaching.repository.TimetableEntryRepository;
import com.coaching.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TimetableService {

    @Autowired
    private TimetableEntryRepository timetableEntryRepository;

    @Autowired
    private UserRepository userRepository;

    public TimetableEntry create(TimetableEntry req, Long instituteId) {
        if (req.getTeacher() != null && req.getTeacher().getId() != null) {
            User teacher = userRepository.findById(req.getTeacher().getId())
                    .orElseThrow(() -> new RuntimeException("Teacher not found"));
            req.setTeacher(teacher);
        }
        Institute institute = new Institute();
        institute.setId(instituteId);
        req.setInstitute(institute);
        req.setActive(true);
        return timetableEntryRepository.save(req);
    }

    public List<TimetableEntry> getByInstitute(Long instituteId) {
        return timetableEntryRepository.findByInstituteIdAndActiveTrueOrderByDayOfWeekAscStartTimeAsc(instituteId);
    }

    public List<TimetableEntry> getByBatch(Long instituteId, String batch) {
        return timetableEntryRepository.findByInstituteIdAndBatchAndActiveTrueOrderByDayOfWeekAscStartTimeAsc(instituteId, batch);
    }

    public List<TimetableEntry> getByTeacher(Long teacherId) {
        return timetableEntryRepository.findByTeacherIdAndActiveTrueOrderByDayOfWeekAscStartTimeAsc(teacherId);
    }

    public TimetableEntry getById(Long id) {
        return timetableEntryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Timetable entry not found: " + id));
    }

    public TimetableEntry update(Long id, TimetableEntry updates) {
        TimetableEntry existing = getById(id);
        if (updates.getDayOfWeek() != null) existing.setDayOfWeek(updates.getDayOfWeek());
        if (updates.getStartTime() != null) existing.setStartTime(updates.getStartTime());
        if (updates.getEndTime() != null) existing.setEndTime(updates.getEndTime());
        if (updates.getSubject() != null) existing.setSubject(updates.getSubject());
        if (updates.getBatch() != null) existing.setBatch(updates.getBatch());
        if (updates.getRoom() != null) existing.setRoom(updates.getRoom());
        if (updates.getTeacher() != null && updates.getTeacher().getId() != null) {
            User teacher = userRepository.findById(updates.getTeacher().getId())
                    .orElseThrow(() -> new RuntimeException("Teacher not found"));
            existing.setTeacher(teacher);
        }
        return timetableEntryRepository.save(existing);
    }

    public void delete(Long id) {
        TimetableEntry entry = getById(id);
        entry.setActive(false);
        timetableEntryRepository.save(entry);
    }
}
