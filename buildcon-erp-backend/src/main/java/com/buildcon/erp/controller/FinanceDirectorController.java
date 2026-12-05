package com.buildcon.erp.controller;

import com.buildcon.erp.model.FinanceDirector;
import com.buildcon.erp.model.Organization;
import com.buildcon.erp.model.Project;
import com.buildcon.erp.model.DashboardShellConfig;
import com.buildcon.erp.repository.FinanceDirectorRepository;
import com.buildcon.erp.repository.DashboardShellConfigRepository;
import com.buildcon.erp.repository.OrganizationRepository;
import com.buildcon.erp.repository.ProjectRepository;
import com.buildcon.erp.payload.request.GenericSignupRequest;
import com.buildcon.erp.payload.response.MessageResponse;
import com.buildcon.erp.service.FinanceDirectorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import com.buildcon.erp.security.services.UserDetailsImpl;

import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/finance-director")
public class FinanceDirectorController {

    @Autowired
    private FinanceDirectorService service;

    @Autowired
    private FinanceDirectorRepository financeDirectorRepository;

    @Autowired
    private DashboardShellConfigRepository dashboardShellConfigRepository;

    @Autowired
    private OrganizationRepository organizationRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private com.buildcon.erp.repository.FaTransactionRepository faTransactionRepository;

    @Autowired
    private com.buildcon.erp.repository.FaCashflowForecastRepository faCashflowForecastRepository;

    @Autowired
    private com.buildcon.erp.repository.BoardApprovalRepository boardApprovalRepository;

    @Autowired
    private com.buildcon.erp.repository.EquipmentRepository equipmentRepository;

    @Autowired
    private com.buildcon.erp.repository.AuditLogRepository auditLogRepository;

    @Autowired
    private com.buildcon.erp.service.OrgRoleRecordService orgRoleRecordService;

    private synchronized String generateTxId() {
        long count = faTransactionRepository.count();
        return String.format("TX-%04d", count + 1);
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody GenericSignupRequest request) {
        FinanceDirector res = service.register(request);
        return ResponseEntity.ok(new MessageResponse("Registered successfully with ID: " + res.getId()));
    }

    private String currentHeaderDate() {
        return java.time.LocalDate.now().format(java.time.format.DateTimeFormatter.ofPattern("dd MMMM yyyy, EEEE"));
    }

    @GetMapping("/dashboard/org/{orgId}")
    public ResponseEntity<?> getDashboard(@PathVariable Long orgId, @AuthenticationPrincipal UserDetailsImpl userDetails) {
        if (userDetails != null && userDetails.getOrganizationId() != null && !userDetails.getOrganizationId().equals(orgId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new MessageResponse("Access Denied: You do not belong to this organization."));
        }
        Optional<Organization> orgOpt = organizationRepository.findById(orgId);
        String orgName = "BuildWell";
        if (orgOpt.isEmpty()) {
            Organization newOrg = new Organization();
            newOrg.setId(orgId);
            newOrg.setName("BuildWell");
            organizationRepository.save(newOrg);
        } else {
            orgName = orgOpt.get().getName();
        }

        String profileName = "Suresh Kumar";
        String profileEmail = "fd@buildcon.com";
        String avatarInitials = "SK";
        String currentUsername = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getName();
        Optional<FinanceDirector> fdOpt = financeDirectorRepository.findByUsername(currentUsername);
        if (fdOpt.isPresent()) {
            FinanceDirector fd = fdOpt.get();
            profileName = fd.getUsername();
            profileEmail = fd.getEmail();
            avatarInitials = fd.getAvatarInitials();
            if (avatarInitials == null || avatarInitials.isBlank()) {
                String initials = java.util.Arrays.stream(fd.getUsername().split(" "))
                    .filter(n -> !n.isEmpty())
                    .map(n -> String.valueOf(n.charAt(0)))
                    .collect(java.util.stream.Collectors.joining(""))
                    .toUpperCase();
                if (initials.length() > 2) {
                    initials = initials.substring(0, 2);
                }
                avatarInitials = initials.isEmpty() ? "FD" : initials;
                fd.setAvatarInitials(avatarInitials);
                financeDirectorRepository.save(fd);
            }
        }

        java.util.List<Project> projects = projectRepository.findByOrganizationId(orgId);
        if (projects.isEmpty()) {
            projectRepository.save(new Project("Skyline Residences", "Location A", 100000000.0, java.time.LocalDate.now(), java.time.LocalDate.now().plusYears(1), orgId));
            projectRepository.save(new Project("Greenfield Apartments", "Location B", 50000000.0, java.time.LocalDate.now(), java.time.LocalDate.now().plusYears(1), orgId));
            projects = projectRepository.findByOrganizationId(orgId);
        }

        java.util.List<DashboardShellConfig> configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "finance-director");
        if (configs.isEmpty()) {
            service.seedFDData(orgId);
            configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "finance-director");
        } else {
            for (DashboardShellConfig c : configs) {
                if ("header_date".equals(c.getConfigKey())) {
                    c.setConfigValue(currentHeaderDate());
                    dashboardShellConfigRepository.save(c);
                }
            }
        }

        java.util.List<com.buildcon.erp.model.FaTransaction> transactions = faTransactionRepository.findByOrganizationId(orgId);
        if (transactions.isEmpty()) {
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "ABC Builders", "Receivable", 12000000.0, "45 Days", "Overdue", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "XYZ Developers", "Receivable", 8500000.0, "30 Days", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Villa Client", "Receivable", 3200000.0, "15 Days", "Pending", orgId));

            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Cement Supplier Corp", "Payable", 4800000.0, "In 7 Days", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Global Steel Inc", "Payable", 6200000.0, "In 15 Days", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "MEP Contracting Ltd", "Payable", 2200000.0, "In 21 Days", "Pending", orgId));
            transactions = faTransactionRepository.findByOrganizationId(orgId);
        }

        java.util.List<com.buildcon.erp.model.FaCashflowForecast> forecasts = faCashflowForecastRepository.findByOrganizationId(orgId);
        if (forecasts.isEmpty()) {
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Jun 24", 18.5, 14.2, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Jul 24", 19.2, 14.8, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Aug 24", 20.1, 15.5, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Sep 24", 21.5, 16.0, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Oct 24", 22.0, 16.8, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Nov 24", 21.8, 16.5, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Dec 24", 23.4, 17.2, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Jan 25", 22.8, 17.0, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Feb 25", 23.9, 17.8, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Mar 25", 25.2, 18.5, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Apr 25", 24.1, 18.0, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("May 25", 24.5, 18.2, orgId));
            forecasts = faCashflowForecastRepository.findByOrganizationId(orgId);
        }

        java.util.Map<String, Object> response = new java.util.HashMap<>();
        response.put("organizationName", orgName);
        response.put("profileName", profileName);
        response.put("profileEmail", profileEmail);
        response.put("avatarInitials", avatarInitials);
        response.put("projects", projects);
        response.put("transactions", transactions);
        response.put("forecasts", forecasts);

        for (DashboardShellConfig c : configs) {
            response.put(c.getConfigKey(), c.getConfigValue());
        }

        return ResponseEntity.ok(response);
    }

    @PutMapping("/profile/update")
    public ResponseEntity<?> updateProfile(@RequestBody java.util.Map<String, String> payload, @AuthenticationPrincipal UserDetailsImpl userDetails) {
        String username = payload.get("username");
        String email = payload.get("email");
        Long orgId = payload.containsKey("organizationId") ? Long.parseLong(payload.get("organizationId")) : null;

        if (orgId == null) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: organizationId is required."));
        }
        if (userDetails != null && userDetails.getOrganizationId() != null && !userDetails.getOrganizationId().equals(orgId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(new MessageResponse("Access Denied: You do not belong to this organization."));
        }

        String currentUsername = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getName();
        Optional<FinanceDirector> fdOpt = financeDirectorRepository.findByUsername(currentUsername);
        if (fdOpt.isPresent()) {
            FinanceDirector fd = fdOpt.get();
            if (username != null && !username.isBlank()) fd.setUsername(username);
            if (email != null && !email.isBlank()) fd.setEmail(email);
            String avatarInitials = payload.get("avatarInitials");
            if (avatarInitials != null && !avatarInitials.isBlank()) fd.setAvatarInitials(avatarInitials);
            financeDirectorRepository.save(fd);
        }

        String[] configKeys = {
            "sidebar_menus", "ai_suggestions", "revenue_mtd", "gross_profit",
            "net_profit", "cash_position", "cash_30_days", "cash_60_days"
        };

        for (String key : configKeys) {
            String val = payload.get(key);
            if (val != null && !val.isBlank()) {
                java.util.List<DashboardShellConfig> configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "finance-director");
                boolean found = false;
                for (DashboardShellConfig c : configs) {
                    if (c.getConfigKey().equals(key)) {
                        c.setConfigValue(val);
                        dashboardShellConfigRepository.save(c);
                        found = true;
                    }
                }
                if (!found) {
                    dashboardShellConfigRepository.save(new DashboardShellConfig("finance-director", key, val, orgId));
                }
            }
        }

        return ResponseEntity.ok(new MessageResponse("Configurations updated successfully."));
    }

    @PostMapping("/ai-chat")
    public ResponseEntity<?> aiChat(@RequestBody java.util.Map<String, String> payload) {
        String msg = payload.get("message");
        String orgIdStr = payload.get("organizationId");

        String profileName = "Finance Director";
        if (orgIdStr != null) {
            try {
                Long orgId = Long.parseLong(orgIdStr);
                String currentUsername = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication().getName();
                Optional<FinanceDirector> fdOpt = financeDirectorRepository.findByUsername(currentUsername);
                if (fdOpt.isPresent()) {
                    profileName = fdOpt.get().getUsername();
                }
            } catch (NumberFormatException ignored) {}
        }

        if (msg != null) {
            try {
                java.net.http.HttpClient client = java.net.http.HttpClient.newHttpClient();
                java.util.Map<String, Object> reqBody = java.util.Map.of(
                    "message", msg,
                    "role", "finance-director",
                    "profileName", profileName,
                    "organizationId", orgIdStr != null ? orgIdStr : ""
                );
                
                com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
                String jsonReq = mapper.writeValueAsString(reqBody);
                
                java.net.http.HttpRequest request = java.net.http.HttpRequest.newBuilder()
                    .uri(java.net.URI.create("https://erp-construction-1-python.onrender.com/api/ai/generic-chat"))
                    .header("Content-Type", "application/json")
                    .header("X-API-Key", "BuildconERPSecretKeyForSecurityAuthenticationJWT")
                    .POST(java.net.http.HttpRequest.BodyPublishers.ofString(jsonReq))
                    .build();
                
                java.net.http.HttpResponse<String> response = client.send(request, java.net.http.HttpResponse.BodyHandlers.ofString());
                if (response.statusCode() == 200) {
                    java.util.Map<String, Object> resMap = mapper.readValue(response.body(), java.util.Map.class);
                    return ResponseEntity.ok(resMap);
                }
            } catch (Exception e) {
                System.out.println("Error calling generic AI chat service: " + e.getMessage());
            }
        }

        return ResponseEntity.ok(java.util.Map.of("response", "I will retrieve financial figures. Please select an AI recommendation option."));
    }

    @GetMapping("/transactions/org/{orgId}")
    public ResponseEntity<?> getTransactions(@PathVariable Long orgId, @RequestParam(required = false) String type) {
        java.util.List<com.buildcon.erp.model.FaTransaction> list = faTransactionRepository.findByOrganizationId(orgId);
        if (list.isEmpty()) {
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Skyline Client (Invoice #04)", "Receivable", 18000000.0, "14 Jul 2026", "Overdue", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Greenfield Residents Association", "Receivable", 12000000.0, "28 Jun 2026", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Oceanic Luxury Villas", "Receivable", 9500000.0, "10 Aug 2026", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Apex Tech Park Developers", "Receivable", 16500000.0, "05 Sep 2026", "Paid", orgId));

            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Concrete Specialist Subcontractor", "Payable", 1200000.0, "09 Jul 2026", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Aaditya Infra (Steel Vendor)", "Payable", 2400000.0, "20 Jun 2026", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "UltraTech ReadyMix Corp", "Payable", 1850000.0, "15 Jul 2026", "Pending", orgId));
            faTransactionRepository.save(new com.buildcon.erp.model.FaTransaction(generateTxId(), "Apex Electrical MEP Contractors", "Payable", 3100000.0, "22 Jul 2026", "Approved", orgId));
            list = faTransactionRepository.findByOrganizationId(orgId);
        }
        if (type != null && !type.isBlank()) {
            final String filterType = type;
            list = list.stream().filter(t -> t.getType().equalsIgnoreCase(filterType)).collect(java.util.stream.Collectors.toList());
        }
        return ResponseEntity.ok(list);
    }

    @PostMapping("/transactions")
    public ResponseEntity<?> createTransaction(@RequestBody com.buildcon.erp.model.FaTransaction tx) {
        if (tx.getTxId() == null || tx.getTxId().isBlank()) {
            tx.setTxId(generateTxId());
        }
        if (tx.getStatus() == null || tx.getStatus().isBlank()) {
            tx.setStatus("Pending");
        }
        com.buildcon.erp.model.FaTransaction saved = faTransactionRepository.save(tx);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/transactions/{id}/status")
    public ResponseEntity<?> updateTransactionStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        Optional<com.buildcon.erp.model.FaTransaction> opt = faTransactionRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        com.buildcon.erp.model.FaTransaction tx = opt.get();
        if (body.containsKey("status")) {
            tx.setStatus(body.get("status"));
        }
        com.buildcon.erp.model.FaTransaction updated = faTransactionRepository.save(tx);
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/forecasts/org/{orgId}")
    public ResponseEntity<?> getForecasts(@PathVariable Long orgId) {
        java.util.List<com.buildcon.erp.model.FaCashflowForecast> list = faCashflowForecastRepository.findByOrganizationId(orgId);
        if (list.isEmpty()) {
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Jan", 1.2, 0.9, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Feb", 1.5, 1.1, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Mar", 1.8, 1.2, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Apr", 1.4, 1.3, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("May", 2.1, 1.4, orgId));
            faCashflowForecastRepository.save(new com.buildcon.erp.model.FaCashflowForecast("Jun", 2.5, 1.6, orgId));
            list = faCashflowForecastRepository.findByOrganizationId(orgId);
        }
        return ResponseEntity.ok(list);
    }

    @PostMapping("/forecasts")
    public ResponseEntity<?> createForecast(@RequestBody com.buildcon.erp.model.FaCashflowForecast forecast) {
        com.buildcon.erp.model.FaCashflowForecast saved = faCashflowForecastRepository.save(forecast);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/notifications/org/{orgId}")
    public ResponseEntity<?> getFinancialNotifications(@PathVariable Long orgId) {
        java.util.List<java.util.Map<String, Object>> notifs = new java.util.ArrayList<>();
        notifs.add(new java.util.HashMap<>(java.util.Map.of(
            "id", 1,
            "title", "High-Value Receivable Overdue",
            "message", "Skyline Client Invoice #04 of ₹1.8 Cr is overdue past 14 Jul 2026. Follow-up triggered.",
            "time", "15 mins ago",
            "unread", true,
            "href", "/finance-director/receivables",
            "type", "receivable"
        )));
        notifs.add(new java.util.HashMap<>(java.util.Map.of(
            "id", 2,
            "title", "Urgent Subcontractor Payable Due",
            "message", "Aaditya Infra (Steel Vendor) payment of ₹24 L is scheduled for release on 20 Jun 2026.",
            "time", "1 hour ago",
            "unread", true,
            "href", "/finance-director/payables",
            "type", "payable"
        )));
        notifs.add(new java.util.HashMap<>(java.util.Map.of(
            "id", 3,
            "title", "Statutory GST Filing Deadline",
            "message", "GSTR-3B monthly return and ITC reconciliation due in 6 days. Draft report generated.",
            "time", "3 hours ago",
            "unread", true,
            "href", "/finance-director/tax",
            "type", "tax"
        )));
        notifs.add(new java.util.HashMap<>(java.util.Map.of(
            "id", 4,
            "title", "AI Cash Flow Forecast Updated",
            "message", "Forecasted 30-day liquid cash surplus increased by 18% to ₹14.3 Cr with new milestone billings.",
            "time", "6 hours ago",
            "unread", false,
            "href", "/finance-director/cash",
            "type", "cash"
        )));
        notifs.add(new java.util.HashMap<>(java.util.Map.of(
            "id", 5,
            "title", "Payout Approval Requested",
            "message", "MEP Contracting Ltd submitted milestone claim for ₹22 L awaiting FD authorization.",
            "time", "1 day ago",
            "unread", false,
            "href", "/finance-director/approvals",
            "type", "approval"
        )));
        return ResponseEntity.ok(notifs);
    }

    @GetMapping("/approvals/org/{orgId}")
    public ResponseEntity<?> getApprovals(@PathVariable Long orgId) {
        java.util.List<com.buildcon.erp.model.BoardApproval> list = boardApprovalRepository.findByOrganizationId(orgId);
        if (list.isEmpty()) {
            boardApprovalRepository.save(new com.buildcon.erp.model.BoardApproval(
                "Vendor Payout", "Ultratech Cement invoice payment for Batch #401", "K. R. Narayanan", "Procurement Manager", "₹48,00,000", "High", "28 May 2025", "Pending", "", null, null, orgId
            ));
            boardApprovalRepository.save(new com.buildcon.erp.model.BoardApproval(
                "Purchase Order", "Structural Steel procurement (Tata Tiscon 550D) - Site B", "S. Balaji", "Project Director", "₹62,00,000", "High", "28 May 2025", "Pending", "", null, null, orgId
            ));
            boardApprovalRepository.save(new com.buildcon.erp.model.BoardApproval(
                "Expense Reimbursement", "Fuel & heavy site logistics voucher clearance", "V. Ramamurthy", "Admin Lead", "₹8,50,000", "Medium", "27 May 2025", "Pending", "", null, null, orgId
            ));
            boardApprovalRepository.save(new com.buildcon.erp.model.BoardApproval(
                "Contractor Advance", "Mobilization advance for deep excavation subcontractor", "MD Executive Office", "Executive Coordinator", "₹15,00,000", "High", "26 May 2025", "Pending", "", null, null, orgId
            ));
            boardApprovalRepository.save(new com.buildcon.erp.model.BoardApproval(
                "Vendor Payout", "MEP Contracting Ltd milestone claim certification", "Priya Sundaram", "Head Procurement", "₹22,00,000", "Medium", "28 May 2025", "Pending", "", null, null, orgId
            ));
            list = boardApprovalRepository.findByOrganizationId(orgId);
        }
        return ResponseEntity.ok(list);
    }

    @PutMapping("/approvals/{id}/action")
    public ResponseEntity<?> updateApprovalAction(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        Optional<com.buildcon.erp.model.BoardApproval> opt = boardApprovalRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        com.buildcon.erp.model.BoardApproval apv = opt.get();
        if (body.containsKey("status")) {
            apv.setStatus(body.get("status"));
        }
        apv.setApprovedBy("Suresh Kumar (Finance Director)");
        apv.setActionDate(java.time.LocalDate.now().format(java.time.format.DateTimeFormatter.ofPattern("dd MMMM yyyy")));
        if (body.containsKey("remarks")) {
            apv.setChairmanRemarks(body.get("remarks"));
        }
        com.buildcon.erp.model.BoardApproval updated = boardApprovalRepository.save(apv);
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/equipment/org/{orgId}")
    public ResponseEntity<?> getEquipment(@PathVariable Long orgId) {
        java.util.List<com.buildcon.erp.model.Equipment> list = equipmentRepository.findByOrganizationId(orgId);
        if (list.isEmpty()) {
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("AST-CRN-001", "Tower Crane 50T Heavy Lift", "IT Park Chennai", "Operational - Periodic Servicing Valid", "15 Jun 2026", "Active", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("AST-MIX-008", "Schwing Stetter Transit Mixer 7m³", "Villa Community Coimbatore", "Operational - Engine Checked", "20 Jun 2026", "Active", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("AST-EXC-003", "Hydraulic Crawler Excavator (CAT 320D3)", "Metro Rail Madurai", "Hydraulic Arm Serviced", "10 Jul 2026", "Active", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("AST-PMP-012", "High-Pressure Concrete Boom Pump 36m", "Mall Bengaluru", "Piston Seal Replacement Scheduled", "05 Jun 2026", "Maintenance", orgId));
            list = equipmentRepository.findByOrganizationId(orgId);
        }
        return ResponseEntity.ok(list);
    }

    @GetMapping("/projects-cost/org/{orgId}")
    public ResponseEntity<?> getProjectsCost(@PathVariable Long orgId) {
        java.util.List<Project> projects = projectRepository.findByOrganizationId(orgId);
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/budget/org/{orgId}")
    public ResponseEntity<?> getBudgets(
            @PathVariable Long orgId,
            @RequestParam(required = false) String projectName) {
        java.util.List<Project> projects = projectRepository.findByOrganizationId(orgId);
        java.util.List<java.util.Map<String, Object>> list = orgRoleRecordService.getListByProject(
                orgId, "FINANCE_DIRECTOR", "BUDGET", null, projectName, () -> {
                    java.util.List<java.util.Map<String, Object>> seed = new java.util.ArrayList<>();
                    int idx = 1;
                    for (Project p : projects) {
                        double allocCr = p.getBudget() != null ? (p.getBudget() / 10000000.0) : 10.0;
                        int pct = p.getActualProgress() != null ? p.getActualProgress() : 65;
                        double consumedCr = Math.round((allocCr * pct / 100.0) * 100.0) / 100.0;
                        java.util.Map<String, Object> m = new java.util.HashMap<>();
                        m.put("id", "BDG-" + String.format("%03d", idx++));
                        m.put("projectId", p.getId());
                        m.put("project", p.getName());
                        m.put("dept", p.getName() + " Cost Center");
                        m.put("costCode", "CC-PRJ-" + p.getId());
                        m.put("allocatedCr", Math.round(allocCr * 100.0) / 100.0);
                        m.put("consumedCr", consumedCr);
                        m.put("consumedPercent", pct);
                        m.put("currentBurn", "₹" + Math.max(10, pct / 2) + " L / wk");
                        m.put("status", pct >= 92 ? "Critical" : (pct >= 80 ? "Nearing Limit" : "Healthy"));
                        m.put("manager", p.getArchitectName() != null ? p.getArchitectName() : "Project Director");
                        m.put("lastUpdated", java.time.LocalDate.now().toString());
                        seed.add(m);
                    }
                    return seed;
                });
        return ResponseEntity.ok(java.util.Map.of("budgets", list, "projects", projects));
    }

    @PostMapping("/budget/org/{orgId}")
    public ResponseEntity<?> createBudget(@PathVariable Long orgId, @RequestBody java.util.Map<String, Object> payload) {
        String id = "BDG-" + (System.currentTimeMillis() % 10000);
        payload.put("id", id);
        payload.putIfAbsent("lastUpdated", java.time.LocalDate.now().toString());
        String pName = payload.get("project") != null ? String.valueOf(payload.get("project")) : null;
        orgRoleRecordService.addListItem(orgId, null, pName, "FINANCE_DIRECTOR", "BUDGET", id, payload);
        return ResponseEntity.ok(payload);
    }

    private java.util.Map<String, Object> buildRecord(Object... kv) {
        java.util.Map<String, Object> m = new java.util.HashMap<>();
        for (int i = 0; i < kv.length; i += 2) {
            m.put(String.valueOf(kv[i]), kv[i + 1]);
        }
        return m;
    }

    @GetMapping("/tax/org/{orgId}")
    public ResponseEntity<?> getTaxRecords(@PathVariable Long orgId) {
        java.util.List<java.util.Map<String, Object>> list = orgRoleRecordService.getOrSeedList(
                orgId, "FINANCE_DIRECTOR", "TAX", () -> {
                    java.util.List<java.util.Map<String, Object>> seed = new java.util.ArrayList<>();
                    seed.add(buildRecord(
                        "id", "TAX-GST-01", "head", "GST Monthly Return (GSTR-3B)", "section", "CGST / SGST Sec 39",
                        "period", "Current Cycle", "dueDate", "20 Next Month", "amountPaid", "₹68,50,000",
                        "amountNumeric", 6850000, "status", "Filed", "arnChallan", "ARN-332605889102",
                        "signatory", "Finance Director", "bankRef", "HDFC-CMS-990182", "filingDate", java.time.LocalDate.now().toString()
                    ));
                    seed.add(buildRecord(
                        "id", "TAX-TDS-01", "head", "TDS Contractors & Subcontractors", "section", "IT Act Sec 194C",
                        "period", "Current Quarter", "dueDate", "07 Next Month", "amountPaid", "₹1,82,00,000",
                        "amountNumeric", 18200000, "status", "Filed", "arnChallan", "CIN-00281-2026-990",
                        "signatory", "Finance Director", "bankRef", "SBI-CORP-488219", "filingDate", java.time.LocalDate.now().toString()
                    ));
                    seed.add(buildRecord(
                        "id", "TAX-ADV-01", "head", "Advance Income Tax Installment", "section", "IT Act Sec 208",
                        "period", "Current FY", "dueDate", "15 Next Quarter", "amountPaid", "₹2,40,00,000",
                        "amountNumeric", 24000000, "status", "Pending Payment", "arnChallan", "CHL-ITD-DRAFT-240",
                        "signatory", "Finance Director", "bankRef", "Scheduled RTGS", "filingDate", "Pending"
                    ));
                    return seed;
                });
        return ResponseEntity.ok(list);
    }

    @PostMapping("/tax/org/{orgId}")
    public ResponseEntity<?> createTaxRecord(@PathVariable Long orgId, @RequestBody java.util.Map<String, Object> payload) {
        String id = "TAX-" + (System.currentTimeMillis() % 10000);
        payload.put("id", id);
        orgRoleRecordService.addListItem(orgId, null, null, "FINANCE_DIRECTOR", "TAX", id, payload);
        return ResponseEntity.ok(payload);
    }

    @PutMapping("/tax/{id}/status")
    public ResponseEntity<?> updateTaxStatus(@PathVariable String id, @RequestBody java.util.Map<String, Object> payload, @RequestParam(defaultValue = "1") Long orgId) {
        java.util.List<java.util.Map<String, Object>> list = orgRoleRecordService.getOrSeedList(orgId, "FINANCE_DIRECTOR", "TAX", null);
        for (java.util.Map<String, Object> rec : list) {
            if (id.equals(String.valueOf(rec.get("id")))) {
                rec.putAll(payload);
                orgRoleRecordService.saveMap(orgId, null, null, "FINANCE_DIRECTOR", "TAX", id, rec);
                return ResponseEntity.ok(rec);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/audit/org/{orgId}")
    public ResponseEntity<?> getAuditLogs(@PathVariable Long orgId) {
        java.util.List<java.util.Map<String, Object>> list = orgRoleRecordService.getOrSeedList(
                orgId, "FINANCE_DIRECTOR", "AUDIT", () -> {
                    java.util.List<java.util.Map<String, Object>> seed = new java.util.ArrayList<>();
                    seed.add(buildRecord(
                        "id", "AUD-2026-01", "auditType", "Annual Statutory Financial Audit", "auditorFirm", "S.R. Batliboi & Associates LLP",
                        "leadPartner", "K. R. Venkatraman (FCA)", "period", "Current FY", "dateConducted", java.time.LocalDate.now().toString(),
                        "findings", "Clean Unqualified Opinion verified against general ledger.", "caroScope", "All 21 Clauses of CARO 2020 verified",
                        "status", "Completed", "opinion", "Unqualified (Clean Opinion)", "riskRating", "Low", "certificateRef", "CERT-STAT-992"
                    ));
                    seed.add(buildRecord(
                        "id", "AUD-2026-02", "auditType", "GST & Input Tax Credit Comprehensive Audit", "auditorFirm", "R. Ramanathan & Co",
                        "leadPartner", "R. Ramanathan (FCA)", "period", "Current Quarter", "dateConducted", java.time.LocalDate.now().toString(),
                        "findings", "GSTR-2B to GSTR-3B matching completed with MySQL invoices.", "caroScope", "Clause (vii) Statutory Dues",
                        "status", "Completed", "opinion", "Fully Reconciled", "riskRating", "Low", "certificateRef", "CERT-GST-401"
                    ));
                    return seed;
                });
        java.util.List<com.buildcon.erp.model.AuditLog> systemAudits = auditLogRepository.findByOrganizationIdOrderByTimestampDesc(orgId);
        return ResponseEntity.ok(java.util.Map.of("audits", list, "systemTrailCount", systemAudits.size(), "systemTrail", systemAudits));
    }

    @PostMapping("/audit/org/{orgId}")
    public ResponseEntity<?> createAuditLog(@PathVariable Long orgId, @RequestBody java.util.Map<String, Object> payload) {
        String id = "AUD-" + (System.currentTimeMillis() % 10000);
        payload.put("id", id);
        orgRoleRecordService.addListItem(orgId, null, null, "FINANCE_DIRECTOR", "AUDIT", id, payload);
        return ResponseEntity.ok(payload);
    }

    @GetMapping("/investments/org/{orgId}")
    public ResponseEntity<?> getInvestments(@PathVariable Long orgId) {
        java.util.List<java.util.Map<String, Object>> list = orgRoleRecordService.getOrSeedList(
                orgId, "FINANCE_DIRECTOR", "INVESTMENTS", () -> {
                    java.util.List<java.util.Map<String, Object>> seed = new java.util.ArrayList<>();
                    seed.add(buildRecord(
                        "id", "INV-001", "instrument", "SBI 180-Day Corporate Term Deposit", "category", "Fixed Deposits",
                        "financialInstitution", "State Bank of India", "folioNumber", "SBI-FD-8891024",
                        "principalAmountCr", 5.0, "annualizedYield", 7.5, "maturityDate", "20 Jun 2027",
                        "daysToMaturity", 180, "accruedInterestLakhs", 18.5, "status", "Active", "liquidityTier", "Fixed Maturity"
                    ));
                    seed.add(buildRecord(
                        "id", "INV-002", "instrument", "HDFC Liquid Fund - Direct Growth", "category", "Liquid Funds",
                        "financialInstitution", "HDFC Mutual Fund", "folioNumber", "HDFC-LF-441029",
                        "principalAmountCr", 4.5, "annualizedYield", 7.2, "maturityDate", "Open Ended",
                        "daysToMaturity", 365, "accruedInterestLakhs", 14.2, "status", "Active", "liquidityTier", "T+1 Redemption"
                    ));
                    return seed;
                });
        return ResponseEntity.ok(list);
    }

    @PostMapping("/investments/org/{orgId}")
    public ResponseEntity<?> createInvestment(@PathVariable Long orgId, @RequestBody java.util.Map<String, Object> payload) {
        String id = "INV-" + (System.currentTimeMillis() % 10000);
        payload.put("id", id);
        orgRoleRecordService.addListItem(orgId, null, null, "FINANCE_DIRECTOR", "INVESTMENTS", id, payload);
        return ResponseEntity.ok(payload);
    }

    @GetMapping("/reports/org/{orgId}")
    public ResponseEntity<?> getReports(@PathVariable Long orgId) {
        java.util.List<java.util.Map<String, Object>> list = orgRoleRecordService.getOrSeedList(
                orgId, "FINANCE_DIRECTOR", "REPORTS", () -> {
                    java.util.List<java.util.Map<String, Object>> seed = new java.util.ArrayList<>();
                    seed.add(buildRecord(
                        "id", "REP-01", "refCode", "REP-PL-CURRENT", "title", "Audited Statement of Profit & Loss (P&L)",
                        "category", "Quarterly", "period", "Current FY", "generatedDate", java.time.LocalDate.now().toString(),
                        "signatory", "Finance Director", "format", "PDF", "fileSize", "4.2 MB",
                        "status", "Certified & Filed", "hash", "SHA256-MYSQL-LIVE-PL", "authority", "MCA / ROC"
                    ));
                    seed.add(buildRecord(
                        "id", "REP-02", "refCode", "REP-CF-CURRENT", "title", "Operating & Capital Cash Flow Statement",
                        "category", "Monthly", "period", "Current Month", "generatedDate", java.time.LocalDate.now().toString(),
                        "signatory", "Finance Director", "format", "Excel", "fileSize", "2.1 MB",
                        "status", "Audited", "hash", "SHA256-MYSQL-LIVE-CF", "authority", "Board Committee"
                    ));
                    return seed;
                });
        return ResponseEntity.ok(list);
    }

    @PostMapping("/reports/org/{orgId}")
    public ResponseEntity<?> createReport(@PathVariable Long orgId, @RequestBody java.util.Map<String, Object> payload) {
        String id = "REP-" + (System.currentTimeMillis() % 10000);
        payload.put("id", id);
        payload.putIfAbsent("generatedDate", java.time.LocalDate.now().toString());
        orgRoleRecordService.addListItem(orgId, null, null, "FINANCE_DIRECTOR", "REPORTS", id, payload);
        return ResponseEntity.ok(payload);
    }
}
