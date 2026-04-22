package com.coaching.service;

import com.coaching.model.Lead;
import com.coaching.repository.LeadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LeadService {
    @Autowired
    private LeadRepository leadRepository;

    public Lead createLead(Lead lead) {
        return leadRepository.save(lead);
    }

    public Lead getLeadById(Long id) {
        return leadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lead not found"));
    }

    public List<Lead> getLeadsByInstitute(Long instituteId) {
        return leadRepository.findByInstituteId(instituteId);
    }

    public Lead updateLead(Long id, Lead updates) {
        Lead lead = getLeadById(id);
        if (updates.getFullName() != null) lead.setFullName(updates.getFullName());
        if (updates.getPhoneNumber() != null) lead.setPhoneNumber(updates.getPhoneNumber());
        if (updates.getEmail() != null) lead.setEmail(updates.getEmail());
        if (updates.getStatus() != null) lead.setStatus(updates.getStatus());
        if (updates.getInterestedCourse() != null) lead.setInterestedCourse(updates.getInterestedCourse());
        if (updates.getNotes() != null) lead.setNotes(updates.getNotes());
        return leadRepository.save(lead);
    }

    public Lead markFollowedUp(Long id) {
        Lead lead = getLeadById(id);
        lead.setLastFollowUp(LocalDateTime.now());
        return leadRepository.save(lead);
    }

    public void deleteLead(Long id) {
        leadRepository.deleteById(id);
    }
}
