package com.buildcon.erp.controller;

import com.buildcon.erp.model.*;
import com.buildcon.erp.payload.response.MessageResponse;
import com.buildcon.erp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/org-admin")
public class OrgAdminController {

    @Autowired private OrgAdminRepository orgAdminRepository;
    @Autowired private OrganizationRepository organizationRepository;
    @Autowired private ProjectRepository projectRepository;
    @Autowired private SitePhotoReportRepository siteLogRepository;
    @Autowired private ClientAppointmentRepository appointmentRepository;
    @Autowired private LabourAttendanceRecordRepository attendanceRepository;
    @Autowired private ComplaintFeedbackRepository complaintRepository;
    @Autowired private PasswordEncoder passwordEncoder;

    @jakarta.annotation.PostConstruct
    public void seedBuildwellIfEmpty() {
        try {
            Long buildwellOrgId = 1L;
            if (orgAdminRepository.findByEmail("orgadmin@buildcon.com").isEmpty()) {
                orgAdminRepository.save(new OrgAdmin(
                        "orgadmin",
                        "orgadmin@buildcon.com",
                        passwordEncoder.encode("password123"),
                        buildwellOrgId
                ));
            }
            if (appointmentRepository.countByOrganizationId(buildwellOrgId) == 0) {
                String today = java.time.LocalDate.now().toString();
                String tomorrow = java.time.LocalDate.now().plusDays(1).toString();
                String nextWeek = java.time.LocalDate.now().plusDays(3).toString();
                appointmentRepository.save(new ClientAppointment(buildwellOrgId, "Aravind Krishnan", "aravind.k@clientmail.com", "+91 98401 11223", "SkyVilla High-Rise - Tower A", "Flat Inspection & Slab 14 Walkthrough", tomorrow, "10:30 AM", "Pending", "Awaiting admin slot confirmation"));
                appointmentRepository.save(new ClientAppointment(buildwellOrgId, "Meenakshi Sundaram", "meenakshi.s@clientmail.com", "+91 98402 44556", "Phoenix Commercial", "Commercial Floor Handover & Agreement Review", nextWeek, "02:00 PM", "Pending", "Requested meeting with Admin & Project Manager"));
                appointmentRepository.save(new ClientAppointment(buildwellOrgId, "Rajeshwar Rao", "rajesh.rao@clientmail.com", "+91 98403 77889", "Emerald Heights", "Milestone Payment Schedule Clarification", today, "04:00 PM", "Approved", "Confirmed conference room B at site office"));
                appointmentRepository.save(new ClientAppointment(buildwellOrgId, "Kavitha Natarajan", "kavitha.n@clientmail.com", "+91 98404 99001", "Skyline Tech Park - Tower B", "MEP & Fire Safety Briefing", nextWeek, "11:30 AM", "Rescheduled", "Moved to 11:30 AM per site engineer availability"));
            }
            if (attendanceRepository.countByOrganizationId(buildwellOrgId) == 0) {
                String today = java.time.LocalDate.now().toString();
                attendanceRepository.save(new LabourAttendanceRecord(buildwellOrgId, "Murugan S.", "Mason", "SkyVilla High-Rise - Tower A", today, "Day Shift", "Present", 8.5, "Slab 14 shuttering & concreting"));
                attendanceRepository.save(new LabourAttendanceRecord(buildwellOrgId, "Karthikeyan P.", "Bar Bender", "SkyVilla High-Rise - Tower A", today, "Day Shift", "Present", 9.0, "Fe550D rebar tying at core wall"));
                attendanceRepository.save(new LabourAttendanceRecord(buildwellOrgId, "Senthil Kumar", "Electrician", "Phoenix Commercial", today, "Day Shift", "Present", 8.0, "Main DB conduit layout"));
                attendanceRepository.save(new LabourAttendanceRecord(buildwellOrgId, "Ramesh Babu", "Plumber", "Emerald Heights", today, "Day Shift", "Half Day", 4.5, "Riser pressure testing"));
                attendanceRepository.save(new LabourAttendanceRecord(buildwellOrgId, "Velu M.", "Carpenter", "Skyline Tech Park - Tower B", today, "Day Shift", "Absent", 0.0, "Medical leave informed"));
                attendanceRepository.save(new LabourAttendanceRecord(buildwellOrgId, "Anbazhagan R.", "Crane Operator", "SkyVilla High-Rise - Tower A", today, "Night Shift", "Present", 8.0, "Tower crane #1 material hoist"));
            }
            if (complaintRepository.countByOrganizationId(buildwellOrgId) == 0) {
                complaintRepository.save(new ComplaintFeedback(buildwellOrgId, "Aravind Krishnan", "Client", "SkyVilla High-Rise - Tower A", "Quality Issue", "Balcony railing alignment check on 9th Floor", "Noticed minor alignment gap on east balcony railing during visit. Kindly inspect before painting.", "High", "Open", ""));
                complaintRepository.save(new ComplaintFeedback(buildwellOrgId, "Meenakshi Sundaram", "Client", "Phoenix Commercial", "Feedback", "Very satisfied with weekly progress updates", "The Client Portal photos and milestone schedule updates are very clear and helpful.", "Low", "Resolved", "Thank you for your kind feedback! We will continue sharing weekly milestone updates."));
                complaintRepository.save(new ComplaintFeedback(buildwellOrgId, "M. Vignesh", "Site Management", "Skyline Tech Park - Tower B", "Complaint", "Material hoist waiting time during morning shift", "Peak morning material hoist queue adds 30 mins delay for upper floor masonry teams.", "Medium", "In Review", "Coordinating staggered hoist slots with Store Manager."));
                complaintRepository.save(new ComplaintFeedback(buildwellOrgId, "Rajeshwar Rao", "Client", "Emerald Heights", "Delay Concern", "Requesting updated completion date for Lobby", "Please share revised tiling completion timeline for Tower B main lobby.", "Medium", "Open", ""));
            }
        } catch (Exception e) {
            System.err.println("OrgAdmin seed error: " + e.getMessage());
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerOrgAdmin(@RequestBody Map<String, Object> body) {
        String username = body.get("username") != null ? body.get("username").toString().trim() : "";
        String email = body.get("email") != null ? body.get("email").toString().trim() : "";
        String password = body.get("password") != null ? body.get("password").toString() : "";
        Long orgId = body.get("organizationId") != null ? Long.valueOf(body.get("organizationId").toString()) : 1L;

        if (username.isEmpty() || email.isEmpty() || password.isEmpty()) {
            return ResponseEntity.badRequest().body(new MessageResponse("Username, email and password are required."));
        }
        if (orgAdminRepository.existsByUsername(username)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Username is already taken!"));
        }
        if (orgAdminRepository.existsByEmail(email)) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is already in use!"));
        }

        OrgAdmin admin = new OrgAdmin(username, email, passwordEncoder.encode(password), orgId);
        OrgAdmin saved = orgAdminRepository.save(admin);
        return ResponseEntity.ok(Map.of(
                "id", saved.getId(),
                "username", saved.getUsername(),
                "email", saved.getEmail(),
                "organizationId", saved.getOrganizationId(),
                "roleName", saved.getRoleName()
        ));
    }

    @GetMapping("/dashboard/org/{orgId}")
    public ResponseEntity<?> getDashboard(@PathVariable Long orgId) {
        Optional<Organization> orgOpt = organizationRepository.findById(orgId);
        Organization org = orgOpt.orElse(null);

        List<Project> projects = projectRepository.findByOrganizationId(orgId);
        List<ClientAppointment> appointments = appointmentRepository.findByOrganizationIdOrderByIdDesc(orgId);
        List<LabourAttendanceRecord> attendance = attendanceRepository.findByOrganizationIdOrderByIdDesc(orgId);
        List<ComplaintFeedback> complaints = complaintRepository.findByOrganizationIdOrderByIdDesc(orgId);
        List<SitePhotoReport> siteLogs = siteLogRepository.findByOrganizationIdOrderByCreatedAtDesc(orgId);

        long activeSites = projects.stream().filter(p -> "Active".equalsIgnoreCase(p.getStatus())).count();
        long delayedSites = projects.stream().filter(p -> "Delayed".equalsIgnoreCase(p.getStatus())).count();
        long pendingAppointments = appointments.stream().filter(a -> "Pending".equalsIgnoreCase(a.getStatus())).count();
        long presentLabour = attendance.stream().filter(a -> "Present".equalsIgnoreCase(a.getStatus())).count();
        long openComplaints = complaints.stream().filter(c -> !"Resolved".equalsIgnoreCase(c.getStatus())).count();

        Map<String, Object> res = new HashMap<>();
        res.put("organizationId", orgId);
        res.put("orgName", org != null ? org.getName() : "Organization #" + orgId);
        res.put("subscriptionTier", org != null && org.getSubscriptionTier() != null ? org.getSubscriptionTier() : "Enterprise");
        res.put("billingPeriod", org != null && org.getBillingPeriod() != null ? org.getBillingPeriod() : "1 Month (Monthly)");
        res.put("billingPrice", org != null ? org.getBillingPrice() : null);
        res.put("subscriptionExpiresAt", org != null && org.getSubscriptionExpiresAt() != null ? org.getSubscriptionExpiresAt().toString() : null);
        res.put("totalProjects", projects.size());
        res.put("activeSites", activeSites);
        res.put("delayedSites", delayedSites);
        res.put("pendingAppointments", pendingAppointments);
        res.put("totalAppointments", appointments.size());
        res.put("presentLabour", presentLabour);
        res.put("totalAttendance", attendance.size());
        res.put("openComplaints", openComplaints);
        res.put("totalComplaints", complaints.size());
        res.put("siteLogsCount", siteLogs.size());
        return ResponseEntity.ok(res);
    }

    // ==================== 1. CLIENT APPOINTMENTS ====================
    @GetMapping("/appointments/org/{orgId}")
    public ResponseEntity<List<ClientAppointment>> getAppointments(@PathVariable Long orgId) {
        return ResponseEntity.ok(appointmentRepository.findByOrganizationIdOrderByIdDesc(orgId));
    }

    @PostMapping("/appointments")
    public ResponseEntity<ClientAppointment> createAppointment(@RequestBody Map<String, Object> body) {
        Long orgId = body.get("organizationId") != null ? Long.valueOf(body.get("organizationId").toString()) : 1L;
        ClientAppointment appt = new ClientAppointment(
                orgId,
                str(body.get("clientName"), "Client"),
                str(body.get("clientEmail"), ""),
                str(body.get("clientPhone"), ""),
                str(body.get("projectName"), "General Inquiry"),
                str(body.get("purpose"), "Site Visit & Briefing"),
                str(body.get("appointmentDate"), java.time.LocalDate.now().plusDays(1).toString()),
                str(body.get("appointmentTime"), "11:00 AM"),
                str(body.get("status"), "Pending"),
                str(body.get("adminNotes"), "")
        );
        return ResponseEntity.ok(appointmentRepository.save(appt));
    }

    @PutMapping("/appointments/{id}/status")
    public ResponseEntity<?> updateAppointmentStatus(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return appointmentRepository.findById(id).map(appt -> {
            if (body.get("status") != null) appt.setStatus(body.get("status").toString());
            if (body.get("adminNotes") != null) appt.setAdminNotes(body.get("adminNotes").toString());
            if (body.get("appointmentDate") != null) appt.setAppointmentDate(body.get("appointmentDate").toString());
            if (body.get("appointmentTime") != null) appt.setAppointmentTime(body.get("appointmentTime").toString());
            return ResponseEntity.ok(appointmentRepository.save(appt));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ==================== 2. SITE MANAGEMENT ====================
    @GetMapping("/sites/org/{orgId}")
    public ResponseEntity<?> getSites(@PathVariable Long orgId) {
        List<Project> projects = projectRepository.findByOrganizationId(orgId);
        List<SitePhotoReport> logs = siteLogRepository.findByOrganizationIdOrderByCreatedAtDesc(orgId);
        return ResponseEntity.ok(Map.of("projects", projects, "siteLogs", logs));
    }

    @PutMapping("/sites/{projectId}/status")
    public ResponseEntity<?> updateSiteStatus(@PathVariable Long projectId, @RequestBody Map<String, Object> body) {
        return projectRepository.findById(projectId).map(p -> {
            if (body.get("status") != null) p.setStatus(body.get("status").toString());
            if (body.get("actualProgress") != null) {
                try {
                    p.setActualProgress((int) Math.round(Double.parseDouble(body.get("actualProgress").toString())));
                } catch (NumberFormatException ignored) {}
            }
            return ResponseEntity.ok(projectRepository.save(p));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ==================== 3. LABOUR ATTENDANCE ====================
    @GetMapping("/attendance/org/{orgId}")
    public ResponseEntity<List<LabourAttendanceRecord>> getAttendance(@PathVariable Long orgId) {
        return ResponseEntity.ok(attendanceRepository.findByOrganizationIdOrderByIdDesc(orgId));
    }

    @PostMapping("/attendance")
    public ResponseEntity<LabourAttendanceRecord> createAttendance(@RequestBody Map<String, Object> body) {
        Long orgId = body.get("organizationId") != null ? Long.valueOf(body.get("organizationId").toString()) : 1L;
        Double hrs = 8.0;
        if (body.get("hoursWorked") != null) {
            try { hrs = Double.parseDouble(body.get("hoursWorked").toString()); } catch (NumberFormatException ignored) {}
        }
        LabourAttendanceRecord rec = new LabourAttendanceRecord(
                orgId,
                str(body.get("workerName"), "Site Worker"),
                str(body.get("trade"), "Mason"),
                str(body.get("siteName"), "Main Site"),
                str(body.get("attendanceDate"), java.time.LocalDate.now().toString()),
                str(body.get("shift"), "Day Shift"),
                str(body.get("status"), "Present"),
                hrs,
                str(body.get("notes"), "")
        );
        return ResponseEntity.ok(attendanceRepository.save(rec));
    }

    @PutMapping("/attendance/{id}/status")
    public ResponseEntity<?> updateAttendanceStatus(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return attendanceRepository.findById(id).map(rec -> {
            if (body.get("status") != null) rec.setStatus(body.get("status").toString());
            if (body.get("hoursWorked") != null) {
                try { rec.setHoursWorked(Double.parseDouble(body.get("hoursWorked").toString())); } catch (NumberFormatException ignored) {}
            }
            if (body.get("notes") != null) rec.setNotes(body.get("notes").toString());
            return ResponseEntity.ok(attendanceRepository.save(rec));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ==================== 4. COMPLAINT & FEEDBACK MANAGEMENT ====================
    @GetMapping("/complaints/org/{orgId}")
    public ResponseEntity<List<ComplaintFeedback>> getComplaints(@PathVariable Long orgId) {
        return ResponseEntity.ok(complaintRepository.findByOrganizationIdOrderByIdDesc(orgId));
    }

    @PostMapping("/complaints")
    public ResponseEntity<ComplaintFeedback> createComplaint(@RequestBody Map<String, Object> body) {
        Long orgId = body.get("organizationId") != null ? Long.valueOf(body.get("organizationId").toString()) : 1L;
        ComplaintFeedback cf = new ComplaintFeedback(
                orgId,
                str(body.get("submittedBy"), "Client / Staff"),
                str(body.get("userRole"), "Client"),
                str(body.get("projectName"), "General"),
                str(body.get("category"), "Feedback"),
                str(body.get("subject"), "General Feedback"),
                str(body.get("message"), ""),
                str(body.get("priority"), "Medium"),
                str(body.get("status"), "Open"),
                str(body.get("adminReply"), "")
        );
        return ResponseEntity.ok(complaintRepository.save(cf));
    }

    @PutMapping("/complaints/{id}/respond")
    public ResponseEntity<?> respondToComplaint(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return complaintRepository.findById(id).map(cf -> {
            if (body.get("status") != null) cf.setStatus(body.get("status").toString());
            if (body.get("adminReply") != null) cf.setAdminReply(body.get("adminReply").toString());
            if (body.get("priority") != null) cf.setPriority(body.get("priority").toString());
            return ResponseEntity.ok(complaintRepository.save(cf));
        }).orElse(ResponseEntity.notFound().build());
    }

    private String str(Object obj, String fallback) {
        if (obj == null) return fallback;
        String s = obj.toString().trim();
        return s.isEmpty() ? fallback : s;
    }
}
