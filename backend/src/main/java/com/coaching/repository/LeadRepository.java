package com.coaching.repository;

import com.coaching.model.Lead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeadRepository extends JpaRepository<Lead, Long> {
    List<Lead> findByInstituteId(Long instituteId);
    List<Lead> findByStatus(Lead.LeadStatus status);
}
