package com.buildcon.erp.controller;

import com.buildcon.erp.model.ContactQuery;
import com.buildcon.erp.repository.ContactQueryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/contact-queries")
public class ContactQueryController {

    @Autowired
    private ContactQueryRepository repository;

    @PostMapping
    public ResponseEntity<?> submitQuery(@RequestBody ContactQuery query) {
        if (query.getName() == null || query.getName().trim().isEmpty()
                || query.getEmail() == null || query.getEmail().trim().isEmpty()
                || query.getMessage() == null || query.getMessage().trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Name, email, and message are required."));
        }
        query.setStatus("New");
        query.setCreatedAt(LocalDateTime.now());
        ContactQuery saved = repository.save(query);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<ContactQuery>> getAllQueries() {
        return ResponseEntity.ok(repository.findAllByOrderByCreatedAtDesc());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return repository.findById(id).map(q -> {
            q.setStatus(status);
            return ResponseEntity.ok(repository.save(q));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteQuery(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Query deleted successfully."));
    }
}
