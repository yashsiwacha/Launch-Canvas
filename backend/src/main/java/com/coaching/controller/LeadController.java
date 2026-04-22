package com.coaching.controller;

import com.coaching.model.Lead;
import com.coaching.service.LeadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/leads")
public class LeadController {
    @Autowired
    private LeadService leadService;

    @PostMapping
    public ResponseEntity<Lead> createLead(@RequestBody Lead lead) {
        return ResponseEntity.ok(leadService.createLead(lead));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Lead> getLead(@PathVariable Long id) {
        return ResponseEntity.ok(leadService.getLeadById(id));
    }

    @GetMapping("/institute/{instituteId}")
    public ResponseEntity<List<Lead>> getLeadsByInstitute(@PathVariable Long instituteId) {
        return ResponseEntity.ok(leadService.getLeadsByInstitute(instituteId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Lead> updateLead(@PathVariable Long id, @RequestBody Lead updates) {
        return ResponseEntity.ok(leadService.updateLead(id, updates));
    }

    @PutMapping("/{id}/follow-up")
    public ResponseEntity<Lead> markFollowedUp(@PathVariable Long id) {
        return ResponseEntity.ok(leadService.markFollowedUp(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLead(@PathVariable Long id) {
        leadService.deleteLead(id);
        return ResponseEntity.noContent().build();
    }
}
