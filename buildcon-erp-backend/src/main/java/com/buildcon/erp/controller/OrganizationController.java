package com.buildcon.erp.controller;

import com.buildcon.erp.model.Organization;
import com.buildcon.erp.service.OrganizationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/organizations")
public class OrganizationController {

    @Autowired
    private OrganizationService service;

    @PostMapping
    public ResponseEntity<?> create(@RequestBody com.buildcon.erp.payload.request.OrgCreationRequest request) {
        Organization res = service.createOrganization(request);
        return ResponseEntity.ok(res);
    }

    @PostMapping("/authenticate")
    public ResponseEntity<?> authenticate(@RequestBody java.util.Map<String, String> request) {
        String name = request.get("name");
        String username = request.get("username");
        String password = request.get("password");

        if (name == null || username == null || password == null) {
            return ResponseEntity.badRequest().body(new com.buildcon.erp.payload.response.MessageResponse("Error: Missing credentials!"));
        }

        java.util.Optional<Organization> orgOpt = service.getAllOrganizations().stream()
                .filter(o -> o.getName().equalsIgnoreCase(name))
                .findFirst();

        if (orgOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(new com.buildcon.erp.payload.response.MessageResponse("Error: Organization not found!"));
        }

        Organization org = orgOpt.get();
        if (username.equals(org.getOrgUsername()) && password.equals(org.getOrgPassword())) {
            return ResponseEntity.ok(org);
        } else {
            return ResponseEntity.status(401).body(new com.buildcon.erp.payload.response.MessageResponse("Error: Invalid credentials!"));
        }
    }

    @GetMapping
    public ResponseEntity<List<Organization>> getAll() {
        return ResponseEntity.ok(service.getAllOrganizations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Organization> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getOrganizationById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.deleteOrganization(id);
        return ResponseEntity.ok("Organization deleted successfully!");
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        Organization res = service.updateOrganizationStatus(id, status);
        return ResponseEntity.ok(res);
    }

    @PutMapping("/{id}/subscription")
    public ResponseEntity<?> updateSubscription(
            @PathVariable Long id,
            @RequestParam String tier,
            @RequestParam(required = false) String billingPeriod,
            @RequestParam(required = false) String billingPrice) {
        Organization res = service.updateOrganizationSubscription(id, tier, billingPeriod, billingPrice);
        return ResponseEntity.ok(res);
    }

    @PutMapping("/{id}/logo")
    public ResponseEntity<?> updateLogo(@PathVariable Long id, @RequestBody java.util.Map<String, String> payload) {
        Organization res = service.updateOrganizationLogo(id, payload != null ? payload.get("logoUrl") : null);
        return ResponseEntity.ok(res);
    }

    @PutMapping("/{id}/customization")
    @SuppressWarnings("unchecked")
    public ResponseEntity<?> updateCustomization(@PathVariable Long id, @RequestBody java.util.Map<String, Object> payload) {
        String tier = payload != null && payload.get("subscriptionTier") != null ? payload.get("subscriptionTier").toString() : null;
        List<String> roles = payload != null && payload.get("customRoles") instanceof List ? (List<String>) payload.get("customRoles") : java.util.Collections.emptyList();
        List<String> features = payload != null && payload.get("customFeatures") instanceof List ? (List<String>) payload.get("customFeatures") : java.util.Collections.emptyList();
        Organization res = service.updateOrganizationCustomization(id, tier, roles, features);
        return ResponseEntity.ok(res);
    }

    @PutMapping("/{id}/expiry")
    public ResponseEntity<?> updateExpiry(@PathVariable Long id, @RequestParam String expiresAt) {
        java.time.LocalDate parsed = java.time.LocalDate.parse(expiresAt);
        Organization res = service.updateOrganizationExpiry(id, parsed);
        return ResponseEntity.ok(res);
    }
}
