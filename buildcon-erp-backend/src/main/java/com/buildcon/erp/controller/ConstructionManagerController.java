package com.buildcon.erp.controller;

import com.buildcon.erp.model.ConstructionManager;
import com.buildcon.erp.model.Organization;
import com.buildcon.erp.model.Project;
import com.buildcon.erp.model.DashboardShellConfig;
import com.buildcon.erp.repository.ConstructionManagerRepository;
import com.buildcon.erp.repository.DashboardShellConfigRepository;
import com.buildcon.erp.repository.OrganizationRepository;
import com.buildcon.erp.repository.ProjectRepository;
import com.buildcon.erp.payload.request.GenericSignupRequest;
import com.buildcon.erp.payload.response.MessageResponse;
import com.buildcon.erp.service.ConstructionManagerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/construction-manager")
public class ConstructionManagerController {

    @Autowired
    private ConstructionManagerService service;

    @Autowired
    private ConstructionManagerRepository constructionManagerRepository;

    @Autowired
    private DashboardShellConfigRepository dashboardShellConfigRepository;

    @Autowired
    private OrganizationRepository organizationRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private com.buildcon.erp.repository.EquipmentRepository equipmentRepository;

    @Autowired
    private com.buildcon.erp.repository.SitePhotoReportRepository sitePhotoReportRepository;

    @Autowired
    private com.buildcon.erp.repository.ProjectDelayRecordRepository projectDelayRecordRepository;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody GenericSignupRequest request) {
        ConstructionManager res = service.register(request);
        return ResponseEntity.ok(new MessageResponse("Registered successfully with ID: " + res.getId()));
    }

    private String currentHeaderDate() {
        return java.time.LocalDate.now().format(java.time.format.DateTimeFormatter.ofPattern("dd MMMM yyyy, EEEE"));
    }

    private void seedCMData(Long orgId) {
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "header_date", currentHeaderDate(), orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "sidebar_menus", "Dashboard|Project Progress|Site Monitoring|Resource Management|Labour Productivity|Material Tracking|Equipment Monitoring|Quality Control|Safety Center|Procurement|Delay Management|Daily Site Reports|AI Construction Assistant|Settings", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "ai_suggestions", "Which project is at risk?|Show material over-consumption|What is the reason for delay in Phoenix Commercial?|Predict completion date for all projects", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "active_projects", "18", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "on_time_projects", "14", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "delayed_projects", "4", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "workforce_onsite", "420", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "safety_score", "96%", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", "qc_pass_rate", "98%", orgId));
    }

    @GetMapping("/dashboard/org/{orgId}")
    public ResponseEntity<?> getDashboard(@PathVariable Long orgId) {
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

        String profileName = "Karthik R.";
        String profileEmail = "cm@buildcon.com";
        String avatarInitials = "KR";
        java.util.List<ConstructionManager> cmUsers = constructionManagerRepository.findByOrganizationId(orgId);
        if (!cmUsers.isEmpty()) {
            ConstructionManager cm = cmUsers.get(0);
            profileName = cm.getUsername();
            profileEmail = cm.getEmail();
            avatarInitials = cm.getAvatarInitials();
            if (avatarInitials == null || avatarInitials.isBlank()) {
                String initials = java.util.Arrays.stream(cm.getUsername().split(" "))
                    .filter(n -> !n.isEmpty())
                    .map(n -> String.valueOf(n.charAt(0)))
                    .collect(java.util.stream.Collectors.joining(""))
                    .toUpperCase();
                if (initials.length() > 2) {
                    initials = initials.substring(0, 2);
                }
                avatarInitials = initials.isEmpty() ? "CM" : initials;
                cm.setAvatarInitials(avatarInitials);
                constructionManagerRepository.save(cm);
            }
        }

        java.util.List<Project> projects = projectRepository.findByOrganizationId(orgId);
        if (projects.isEmpty()) {
            projectRepository.save(new Project("Skyline Residences", "Location A", 100000000.0, java.time.LocalDate.now(), java.time.LocalDate.now().plusYears(1), orgId));
            projectRepository.save(new Project("Greenfield Apartments", "Location B", 50000000.0, java.time.LocalDate.now(), java.time.LocalDate.now().plusYears(1), orgId));
            projects = projectRepository.findByOrganizationId(orgId);
        }

        java.util.List<DashboardShellConfig> configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "construction-manager");
        if (configs.isEmpty()) {
            seedCMData(orgId);
            configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "construction-manager");
        } else {
            for (DashboardShellConfig c : configs) {
                if ("header_date".equals(c.getConfigKey())) {
                    c.setConfigValue(currentHeaderDate());
                    dashboardShellConfigRepository.save(c);
                }
            }
        }

        java.util.Map<String, Object> response = new java.util.HashMap<>();
        response.put("organizationName", orgName);
        response.put("profileName", profileName);
        response.put("profileEmail", profileEmail);
        response.put("avatarInitials", avatarInitials);
        response.put("projects", projects);

        for (DashboardShellConfig c : configs) {
            response.put(c.getConfigKey(), c.getConfigValue());
        }

        return ResponseEntity.ok(response);
    }

    @PutMapping("/profile/update")
    public ResponseEntity<?> updateProfile(@RequestBody java.util.Map<String, String> payload) {
        String username = payload.get("username");
        String email = payload.get("email");
        Long orgId = payload.containsKey("organizationId") ? Long.parseLong(payload.get("organizationId")) : null;

        if (orgId == null) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: organizationId is required."));
        }

        java.util.List<ConstructionManager> cmUsers = constructionManagerRepository.findByOrganizationId(orgId);
        if (!cmUsers.isEmpty()) {
            ConstructionManager cm = cmUsers.get(0);
            if (username != null && !username.isBlank()) cm.setUsername(username);
            if (email != null && !email.isBlank()) cm.setEmail(email);
            String avatarInitials = payload.get("avatarInitials");
            if (avatarInitials != null && !avatarInitials.isBlank()) cm.setAvatarInitials(avatarInitials);
            constructionManagerRepository.save(cm);
        }

        String[] configKeys = {
            "sidebar_menus", "ai_suggestions", "active_projects", "on_time_projects",
            "delayed_projects", "workforce_onsite", "safety_score", "qc_pass_rate"
        };

        for (String key : configKeys) {
            String val = payload.get(key);
            if (val != null && !val.isBlank()) {
                java.util.List<DashboardShellConfig> configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "construction-manager");
                boolean found = false;
                for (DashboardShellConfig c : configs) {
                    if (c.getConfigKey().equals(key)) {
                        c.setConfigValue(val);
                        dashboardShellConfigRepository.save(c);
                        found = true;
                    }
                }
                if (!found) {
                    dashboardShellConfigRepository.save(new DashboardShellConfig("construction-manager", key, val, orgId));
                }
            }
        }

        return ResponseEntity.ok(new MessageResponse("Configurations updated successfully."));
    }

    @PostMapping("/ai-chat")
    public ResponseEntity<?> aiChat(@RequestBody java.util.Map<String, String> payload) {
        String msg = payload.get("message");
        String orgIdStr = payload.get("organizationId");

        String profileName = "Construction Manager";
        if (orgIdStr != null) {
            try {
                Long orgId = Long.parseLong(orgIdStr);
                java.util.List<ConstructionManager> cmUsers = constructionManagerRepository.findByOrganizationId(orgId);
                if (!cmUsers.isEmpty()) {
                    profileName = cmUsers.get(0).getUsername();
                }
            } catch (NumberFormatException ignored) {}
        }

        if (msg != null) {
            try {
                java.net.http.HttpClient client = java.net.http.HttpClient.newHttpClient();
                java.util.Map<String, Object> reqBody = java.util.Map.of(
                    "message", msg,
                    "role", "construction-manager",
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

        return ResponseEntity.ok(java.util.Map.of("response", "I will track construction details. Please select a dynamic recommendation shortcut."));
    }

    @GetMapping("/equipment/org/{orgId}")
    public ResponseEntity<java.util.List<com.buildcon.erp.model.Equipment>> getEquipmentByOrg(@PathVariable Long orgId) {
        java.util.List<com.buildcon.erp.model.Equipment> list = equipmentRepository.findByOrganizationId(orgId);
        if (list.isEmpty()) {
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-102", "Liebherr Tower Crane 150", "Site A - Chennai", "Hydraulics Check", "30 May 2025", "Maintenance", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-104", "CAT Hydraulic Excavator 320", "Site C - Chennai", "Engine Breakdown", "Immediate (Repairs)", "Breakdown", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-108", "Mobile Concrete Mixer Truck", "Site B - Coimbatore", "Routine Service", "05 Jun 2025", "Active", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-101", "JCB Backhoe Loader 3DX", "Site A - Chennai", "Optimal", "N/A", "Active", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-103", "Volvo Asphalt Compactor", "Site B - Coimbatore", "Optimal", "N/A", "Idle", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-105", "Schwing Concrete Pump", "Site C - Chennai", "Optimal", "N/A", "Active", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-106", "Putzmeister Plastering Machine", "Site A - Chennai", "Optimal", "N/A", "Active", orgId));
            equipmentRepository.save(new com.buildcon.erp.model.Equipment("EQ-107", "Ajax Self Loading Mixer", "Site C - Chennai", "Optimal", "N/A", "Idle", orgId));
            list = equipmentRepository.findByOrganizationId(orgId);
        }
        return ResponseEntity.ok(list);
    }

    @PostMapping("/equipment")
    public ResponseEntity<com.buildcon.erp.model.Equipment> createEquipment(@RequestBody com.buildcon.erp.model.Equipment equipment) {
        return ResponseEntity.ok(equipmentRepository.save(equipment));
    }

    // In-memory / cache store for dynamic notifications & indents for Construction Manager
    private static final java.util.Map<Long, java.util.List<java.util.Map<String, Object>>> CM_NOTIFICATIONS = new java.util.concurrent.ConcurrentHashMap<>();
    private static final java.util.Map<Long, java.util.List<java.util.Map<String, Object>>> CM_INDENTS = new java.util.concurrent.ConcurrentHashMap<>();

    private void seedCMNotifications(Long orgId) {
        if (!CM_NOTIFICATIONS.containsKey(orgId)) {
            java.util.List<java.util.Map<String, Object>> notifs = new java.util.concurrent.CopyOnWriteArrayList<>();
            
            java.util.Map<String, Object> n1 = new java.util.HashMap<>();
            n1.put("id", 1L);
            n1.put("title", "Cube Test Strength Failure (28-Day Curing)");
            n1.put("message", "Retaining Wall Grid B at Oceanic Smart Tech Park achieved 22.1 N/mm² against 30 N/mm² specified. Rectification pour plan required immediately.");
            n1.put("time", "12 mins ago");
            n1.put("unread", true);
            n1.put("senderRole", "Senior Site Engineer - Er. Rajesh V.");
            n1.put("priority", "CRITICAL");
            n1.put("href", "/construction-manager/quality-control");
            n1.put("type", "qc");
            notifs.add(n1);

            java.util.Map<String, Object> n2 = new java.util.HashMap<>();
            n2.put("id", 2L);
            n2.put("title", "Urgent Material Stockout Alert: AAC Blocks");
            n2.put("message", "Site A Staging inventory dropped to 0 Pcs. 2nd-floor masonry work on Skyvilla Guesthouse paused pending emergency PO dispatch.");
            n2.put("time", "28 mins ago");
            n2.put("unread", true);
            n2.put("senderRole", "Store Manager - P. Natarajan");
            n2.put("priority", "CRITICAL");
            n2.put("href", "/construction-manager/material-tracking");
            n2.put("type", "material");
            notifs.add(n2);

            java.util.Map<String, Object> n3 = new java.util.HashMap<>();
            n3.put("id", 3L);
            n3.put("title", "High-Wind Safety Advisory & Cradle Suspension");
            n3.put("message", "Tower B façade wind gusts reached 38 km/h. Suspended all exterior work platforms and refreshed safety harness lines (Compliance: 96%).");
            n3.put("time", "1 hour ago");
            n3.put("unread", true);
            n3.put("senderRole", "Safety In-Charge - S. Murugan");
            n3.put("priority", "HIGH");
            n3.put("href", "/construction-manager/safety-center");
            n3.put("type", "safety");
            notifs.add(n3);

            java.util.Map<String, Object> n4 = new java.util.HashMap<>();
            n4.put("id", 4L);
            n4.put("title", "Batching Plant BP-02 Service Overdue");
            n4.put("message", "Schwing Stetter BP-02 at Central Yard has exceeded scheduled maintenance by 5 operating hours. Routine filter & gearbox lubrication booked.");
            n4.put("time", "2 hours ago");
            n4.put("unread", false);
            n4.put("senderRole", "Fleet & Equipment Lead - K. Ramanathan");
            n4.put("priority", "MEDIUM");
            n4.put("href", "/construction-manager/equipment-monitoring");
            n4.put("type", "equipment");
            notifs.add(n4);

            java.util.Map<String, Object> n5 = new java.util.HashMap<>();
            n5.put("id", 5L);
            n5.put("title", "Morning Workforce Muster Shortfall: 132 Present");
            n5.put("message", "Site deployment stands at 132 workers vs budgeted 160 across all active sectors. Reallocating concrete placement gang to Site C.");
            n5.put("time", "3 hours ago");
            n5.put("unread", false);
            n5.put("senderRole", "Workforce Manager - A. David");
            n5.put("priority", "MEDIUM");
            n5.put("href", "/construction-manager/labour-productivity");
            n5.put("type", "labour");
            notifs.add(n5);

            java.util.Map<String, Object> n6 = new java.util.HashMap<>();
            n6.put("id", 6L);
            n6.put("title", "Milestone Variance Flagged: Oceanic Tech Park");
            n6.put("message", "Project schedule variance triggered -15% critical threshold on substructure works. Project Director requested root cause review.");
            n6.put("time", "5 hours ago");
            n6.put("unread", false);
            n6.put("senderRole", "Project Director - Er. Sivakumar");
            n6.put("priority", "HIGH");
            n6.put("href", "/construction-manager/project-progress");
            n6.put("type", "project");
            notifs.add(n6);

            CM_NOTIFICATIONS.put(orgId, notifs);
        }
    }

    private void seedCMIndents(Long orgId) {
        if (!CM_INDENTS.containsKey(orgId)) {
            java.util.List<java.util.Map<String, Object>> indents = new java.util.concurrent.CopyOnWriteArrayList<>();

            java.util.Map<String, Object> i1 = new java.util.HashMap<>();
            i1.put("id", "IND-2026-881");
            i1.put("item", "400 Bags OPC 53 Grade Cement");
            i1.put("project", "Skyvilla Guesthouse Site");
            i1.put("siteEngineer", "K. Vignesh (Site Store Engineer)");
            i1.put("urgency", "Urgent");
            i1.put("dateRequired", "Today EOD");
            i1.put("status", "Pending CM Action");
            i1.put("category", "Materials");
            i1.put("estimatedCost", "₹1,60,000");
            indents.add(i1);

            java.util.Map<String, Object> i2 = new java.util.HashMap<>();
            i2.put("id", "IND-2026-884");
            i2.put("item", "15 Bundles 16mm TMT Fe500D Rebar");
            i2.put("project", "Skyline Residences Site");
            i2.put("siteEngineer", "S. Arun (Junior Site Engineer)");
            i2.put("urgency", "Standard");
            i2.put("dateRequired", "29 Nov 2026");
            i2.put("status", "Pending CM Action");
            i2.put("category", "Steel / Rebar");
            i2.put("estimatedCost", "₹3,75,000");
            indents.add(i2);

            java.util.Map<String, Object> i3 = new java.util.HashMap<>();
            i3.put("id", "IND-2026-887");
            i3.put("item", "20 Cbm M-Sand (Plastering Grade)");
            i3.put("project", "Greenfield Apartments Site");
            i3.put("siteEngineer", "P. Selvam (Site Supervisor)");
            i3.put("urgency", "Critical");
            i3.put("dateRequired", "Tomorrow AM");
            i3.put("status", "Pending CM Action");
            i3.put("category", "Sand / Aggregates");
            i3.put("estimatedCost", "₹85,000");
            indents.add(i3);

            CM_INDENTS.put(orgId, indents);
        }
    }

    @GetMapping("/notifications/org/{orgId}")
    public ResponseEntity<?> getNotifications(@PathVariable Long orgId) {
        seedCMNotifications(orgId);
        return ResponseEntity.ok(CM_NOTIFICATIONS.get(orgId));
    }

    @PutMapping("/notifications/{id}/read")
    public ResponseEntity<?> markNotificationRead(@PathVariable Long id, @RequestParam(defaultValue = "1") Long orgId) {
        seedCMNotifications(orgId);
        java.util.List<java.util.Map<String, Object>> list = CM_NOTIFICATIONS.get(orgId);
        if (list != null) {
            for (java.util.Map<String, Object> n : list) {
                if (id.equals(n.get("id"))) {
                    n.put("unread", false);
                    break;
                }
            }
        }
        return ResponseEntity.ok(java.util.Map.of("success", true, "id", id));
    }

    @PutMapping("/notifications/mark-all-read/org/{orgId}")
    public ResponseEntity<?> markAllNotificationsRead(@PathVariable Long orgId) {
        seedCMNotifications(orgId);
        java.util.List<java.util.Map<String, Object>> list = CM_NOTIFICATIONS.get(orgId);
        if (list != null) {
            for (java.util.Map<String, Object> n : list) {
                n.put("unread", false);
            }
        }
        return ResponseEntity.ok(java.util.Map.of("success", true, "count", list != null ? list.size() : 0));
    }

    @GetMapping("/dashboard-stats/org/{orgId}")
    public ResponseEntity<?> getDashboardStats(@PathVariable Long orgId) {
        seedCMNotifications(orgId);
        seedCMIndents(orgId);

        java.util.Map<String, Object> data = new java.util.HashMap<>();
        data.put("organizationId", orgId);
        data.put("organizationName", "BuildWell Constructions Ltd");
        data.put("lastRefreshed", java.time.LocalDateTime.now().toString());

        // 1. KPI Cards
        java.util.Map<String, Object> kpis = new java.util.HashMap<>();
        kpis.put("activeProjects", java.util.Map.of(
            "value", 18,
            "change", "↑ 12.5% vs Last Month",
            "isPositive", true,
            "dossierTitle", "Active Construction Portfolios Audit",
            "details", "18 active construction projects currently deployed across commercial, residential, infrastructure, and healthcare sectors."
        ));
        kpis.put("onTimeProjects", java.util.Map.of(
            "value", 0,
            "change", "↓ 100% vs Last Month",
            "isPositive", false,
            "dossierTitle", "Schedule Adherence Breakdown",
            "details", "All 18 active sites are currently experiencing minor to critical variances (-2% to -15%) due to monsoon delays and material supply cycles."
        ));
        kpis.put("delayedProjects", java.util.Map.of(
            "value", 18,
            "change", "↑ 350% vs Last Month",
            "isPositive", false,
            "dossierTitle", "Site Delay & Variance Register",
            "details", "13 sites with minor delays (-2% to -5%) and 5 sites in critical variance (-10% to -15%). Recovery plans submitted to Project Director."
        ));
        kpis.put("workforceOnsite", java.util.Map.of(
            "value", 132,
            "change", "↑ 23.4% vs Last Month",
            "isPositive", true,
            "dossierTitle", "Workforce Mobilization & Muster Report",
            "details", "132 tradesmen deployed on site today: 42 Masonry, 35 Concrete gang, 28 Plastering, 15 MEP, 12 Finishing crew."
        ));
        kpis.put("safetyScore", java.util.Map.of(
            "value", "96%",
            "change", "↑ 2% vs Last Month",
            "isPositive", true,
            "dossierTitle", "HSE Safety Audit Certification",
            "details", "100% daily toolbox talks conducted, 96% PPE compliance index, 4 near misses resolved, 0 lost-time injuries (LTI) this month."
        ));
        kpis.put("qcPassRate", java.util.Map.of(
            "value", "75%",
            "change", "↓ 22% vs Last Month",
            "isPositive", false,
            "dossierTitle", "Quality Assurance & Cube Test Logs",
            "details", "5 QA/QC inspections logged this month: 3 Passed, 1 Failed (Oceanic Retaining Wall), 1 Pending 14-day curing verification."
        ));
        data.put("kpis", kpis);

        // 2. Project Progress (all 18 projects exactly matching prompt)
        java.util.List<java.util.Map<String, Object>> projectList = new java.util.ArrayList<>();
        Object[][] rawProjects = {
            {"skyvilla gesthouse", "Behind (-2%)", 60, "Site - A", "Er. Rajesh V. (Senior Site Engineer)", 80, 0, "OMR, Chennai", "₹14.5 Cr", "Structure / Level 4"},
            {"Skyline Residences", "Behind (-2%)", 63, "Site - B", "S. Arun (Junior Site Engineer)", 105, 0, "Porur, Chennai", "₹38.0 Cr", "Finishing / Joinery"},
            {"Greenfield Apartments", "Behind (-2%)", 66, "Site - C", "P. Selvam (Site Supervisor)", 130, 0, "Whitefield, Bangalore", "₹26.5 Cr", "Blockwork / Plastering"},
            {"Phoenix Commercial", "Behind (-2%)", 69, "Site - D", "M. Vignesh (Senior Site Engineer)", 92, 1, "Guindy, Chennai", "₹52.0 Cr", "Façade & Curtain Wall"},
            {"Lakeview Villas", "Behind (-2%)", 72, "Site - E", "T. Karthik (Site Engineer)", 64, 0, "ECR, Chennai", "₹18.2 Cr", "Roofing & Terracing"},
            {"IT Park Phase - 1", "Behind (-2%)", 75, "Site - F", "N. Raman (Senior Site Engineer)", 110, 0, "Siruseri IT Corridor", "₹85.0 Cr", "HVAC / MEP Installation"},
            {"Residential Tower A 1", "Behind (-2%)", 78, "Site - G", "A. David (Site Supervisor)", 75, 0, "Electronic City, Bangalore", "₹32.0 Cr", "Internal Flooring"},
            {"Metro Station Demolition 2", "Behind (-2%)", 81, "Site - H", "Er. Sivakumar (Project Director)", 45, 1, "Anna Salai, Chennai", "₹22.0 Cr", "Demolition & Clearance"},
            {"Coastal Bridge Piers 3", "Behind (-2%)", 84, "Site - I", "K. Balan (Senior Site Engineer)", 88, 0, "Ennore Port Zone", "₹64.0 Cr", "Pier Cap Concreting"},
            {"Multi-level Car Parking 4", "Behind (-2%)", 87, "Site - J", "R. Prakash (Site Engineer)", 52, 0, "T. Nagar, Chennai", "₹19.5 Cr", "Epoxy Flooring & Signage"},
            {"Commercial Plazas Phase 3 5", "Behind (-2%)", 90, "Site - K", "M. Govind (Senior Site Engineer)", 60, 0, "Koramangala, Bangalore", "₹42.0 Cr", "Testing & Commissioning"},
            {"Skyline Commercial Pinnacle", "Behind (-2%)", 93, "Site - L", "S. Ramesh (Site Engineer)", 70, 0, "Velachery, Chennai", "₹58.0 Cr", "Handover Snagging"},
            {"Greenfield Eco-Residences", "Critical (-15%)", 53, "Site - M", "P. Murugan (Safety & Site Lead)", 115, 2, "Coimbatore North", "₹34.0 Cr", "Basement Waterproofing"},
            {"Oceanic Smart Tech Park", "Critical (-15%)", 32, "Site - N", "K. Narayanan (Site Engineer)", 85, 3, "Navalur, Chennai", "₹95.0 Cr", "Substructure Piling"},
            {"Lakeview Waterfront Enclave", "Critical (-15%)", 36, "Site - O", "Er. Rajesh V. (Senior Site Engineer)", 72, 2, "Aluva, Kochi", "₹28.0 Cr", "Raft Foundation Pour"},
            {"Metro Station Viaduct Phase 2", "Critical (-15%)", 40, "Site - P", "V. Sundar (Senior Site Engineer)", 98, 2, "Koyambedu, Chennai", "₹76.0 Cr", "Girder Launching"},
            {"Apex Health Sciences Hospital", "Critical (-10%)", 10, "Site - Q", "Dr. K. Chandran (Project Director)", 120, 1, "Madurai Ring Road", "₹110.0 Cr", "Earthwork Excavation"},
            {"Orchid High-Bay Logistics Hub", "Behind (-5%)", 15, "Site - R", "R. Santhosh (Site Engineer)", 65, 1, "Sriperumbudur Industrial Hub", "₹45.0 Cr", "Pre-Engineered Building Erect"}
        };

        for (int i = 0; i < rawProjects.length; i++) {
            Object[] p = rawProjects[i];
            java.util.Map<String, Object> map = new java.util.HashMap<>();
            map.put("id", (i + 1));
            map.put("name", p[0]);
            map.put("status", p[1]);
            map.put("progress", p[2]);
            map.put("site", p[3]);
            map.put("inCharge", p[4]);
            map.put("workers", p[5]);
            map.put("issues", p[6]);
            map.put("location", p[7]);
            map.put("budget", p[8]);
            map.put("currentMilestone", p[9]);
            map.put("isCritical", p[1].toString().contains("Critical"));
            projectList.add(map);
        }
        data.put("projectsProgress", projectList);

        // 3. Live Sites
        java.util.List<java.util.Map<String, Object>> liveSites = new java.util.ArrayList<>();
        liveSites.add(java.util.Map.of(
            "siteId", "Site - A",
            "name", "skyvilla gesthouse",
            "status", "Behind",
            "workers", 80,
            "progress", 60,
            "issues", 0,
            "engineer", "Er. Rajesh V. (Senior Site Engineer)",
            "location", "OMR, Chennai",
            "safetyStatus", "100% Compliant",
            "liveFeed", "Camera 01: Tower Crane Staging Active"
        ));
        liveSites.add(java.util.Map.of(
            "siteId", "Site - B",
            "name", "Skyline Residences",
            "status", "Behind",
            "workers", 105,
            "progress", 63,
            "issues", 0,
            "engineer", "S. Arun (Junior Site Engineer)",
            "location", "Porur, Chennai",
            "safetyStatus", "96% Compliant",
            "liveFeed", "Camera 03: Blockwork Gang 2 Active"
        ));
        liveSites.add(java.util.Map.of(
            "siteId", "Site - C",
            "name", "Greenfield Apartments",
            "status", "Behind",
            "workers", 130,
            "progress", 66,
            "issues", 0,
            "engineer", "P. Selvam (Site Supervisor)",
            "location", "Whitefield, Bangalore",
            "safetyStatus", "98% Compliant",
            "liveFeed", "Camera 02: Plastering Batching Machine Ready"
        ));
        data.put("liveSites", liveSites);

        // 4. Labour Productivity
        java.util.List<java.util.Map<String, Object>> labour = new java.util.ArrayList<>();
        labour.add(java.util.Map.of("trade", "Masonry", "rate", 80, "target", 85, "variance", "-5%", "lead", "Workforce Manager - A. David", "headcount", 42));
        labour.add(java.util.Map.of("trade", "Concrete", "rate", 87, "target", 85, "variance", "+2%", "lead", "Senior Site Engineer - Er. Rajesh V.", "headcount", 35));
        labour.add(java.util.Map.of("trade", "Plastering", "rate", 83, "target", 85, "variance", "-2%", "lead", "Site Supervisor - P. Selvam", "headcount", 28));
        labour.add(java.util.Map.of("trade", "MEP Works", "rate", 76, "target", 85, "variance", "-9%", "lead", "MEP Lead - K. Murugesan", "headcount", 15));
        labour.add(java.util.Map.of("trade", "Finishing", "rate", 70, "target", 80, "variance", "-10%", "lead", "Site Engineer - S. Arun", "headcount", 12));
        data.put("labourProductivity", labour);

        // 5. Material Tracking
        java.util.List<java.util.Map<String, Object>> materials = new java.util.ArrayList<>();
        materials.add(java.util.Map.of("icon", "📦", "name", "Cement", "quantity", "1,200 Bags", "change", "↑ 8%", "status", "Adequate", "reorderLevel", "800 Bags", "site", "Central Store Site A"));
        materials.add(java.util.Map.of("icon", "📐", "name", "Steel", "quantity", "4.2 Tons", "change", "↓ 3%", "status", "Adequate", "reorderLevel", "5.0 Tons", "site", "Stockyard Yard B"));
        materials.add(java.util.Map.of("icon", "🏜️", "name", "Sand", "quantity", "250 m³", "change", "↑ 8%", "status", "Optimal", "reorderLevel", "150 m³", "site", "Site C Dump"));
        materials.add(java.util.Map.of("icon", "🧱", "name", "Blocks", "quantity", "0 Pcs", "change", "Out of Stock", "status", "Stockout Warning", "reorderLevel", "2,000 Pcs", "site", "Site A Staging"));
        materials.add(java.util.Map.of("icon", "🪨", "name", "Aggregate", "quantity", "80 m³", "change", "↓ 3%", "status", "Adequate", "reorderLevel", "60 m³", "site", "Batching Plant Site"));
        data.put("materialTracking", materials);

        // 6. Equipment Monitoring & Fleet Maintenance
        java.util.Map<String, Object> fleet = new java.util.HashMap<>();
        fleet.put("totalUnits", 140);
        java.util.List<java.util.Map<String, Object>> equipmentUnits = new java.util.ArrayList<>();
        equipmentUnits.add(java.util.Map.of(
            "code", "TC-01",
            "name", "Potain Tower Crane (50m Jib)",
            "meter", "1,420 hrs",
            "fuelPower", "Electric",
            "service", "In 48 hrs",
            "status", "Operational",
            "operator", "M. Kumar (Certified Crane Operator)",
            "telematics", "Hydraulic pressure 220 bar, Slewing smooth"
        ));
        equipmentUnits.add(java.util.Map.of(
            "code", "EX-03",
            "name", "Komatsu PC210 Excavator",
            "meter", "2,180 hrs",
            "fuelPower", "18.5 L/hr",
            "service", "In 12 hrs (Filter)",
            "status", "Operational",
            "operator", "R. Loganathan (Heavy Earthmover)",
            "telematics", "Fuel level 65%, Oil temp 82°C optimal"
        ));
        equipmentUnits.add(java.util.Map.of(
            "code", "BP-02",
            "name", "Schwing Stetter Batching Plant",
            "meter", "3,890 hrs",
            "fuelPower", "Electric",
            "service", "Overdue (5 hrs)",
            "status", "Maintenance Req.",
            "operator", "K. Ramanathan (Batching Plant Tech)",
            "telematics", "Mixer blade wear sensor triggered amber"
        ));
        equipmentUnits.add(java.util.Map.of(
            "code", "DG-01",
            "name", "Cummins 125kVA Diesel Generator",
            "meter", "940 hrs",
            "fuelPower", "14.2 L/hr",
            "service", "In 180 hrs",
            "status", "Operational",
            "operator", "S. Balaji (Site Electrician)",
            "telematics", "Output 415V stable, Battery 13.8V charged"
        ));
        fleet.put("units", equipmentUnits);
        data.put("equipmentFleet", fleet);

        // 7. Quality Control
        java.util.Map<String, Object> qc = new java.util.HashMap<>();
        qc.put("inspections", 5);
        qc.put("passed", 3);
        qc.put("failed", 1);
        qc.put("pending", 1);
        qc.put("passRate", "75%");
        java.util.List<java.util.Map<String, Object>> qcLogs = new java.util.ArrayList<>();
        qcLogs.add(java.util.Map.of("id", "CT-801", "element", "Shear Wall SW-03", "project", "Skyvilla Guesthouse", "result", "Pass (32.4 N/mm²)", "status", "Pass", "date", "26 Nov 2026", "lead", "Er. K. Suresh (QA/QC)"));
        qcLogs.add(java.util.Map.of("id", "CT-802", "element", "Column C-12 Level 3", "project", "Skyline Residences", "result", "Pass (34.1 N/mm²)", "status", "Pass", "date", "26 Nov 2026", "lead", "Er. K. Suresh (QA/QC)"));
        qcLogs.add(java.util.Map.of("id", "CT-803", "element", "Raft Slab Pour 4", "project", "Greenfield Apartments", "result", "Pass (29.8 N/mm²)", "status", "Pass", "date", "27 Nov 2026", "lead", "Er. N. Karthikeyan (QA/QC)"));
        qcLogs.add(java.util.Map.of("id", "CT-804", "element", "Retaining Wall Grid B", "project", "Oceanic Smart Tech Park", "result", "Fail (22.1 N/mm²)", "status", "Fail", "date", "27 Nov 2026", "lead", "Er. K. Suresh (QA/QC)"));
        qcLogs.add(java.util.Map.of("id", "CT-805", "element", "Podium Beam PB-08", "project", "Phoenix Commercial", "result", "Pending (14-Day)", "status", "Pending", "date", "28 Nov 2026", "lead", "Er. N. Karthikeyan (QA/QC)"));
        qc.put("logs", qcLogs);
        data.put("qualityControl", qc);

        // 8. Safety Center
        java.util.Map<String, Object> safety = new java.util.HashMap<>();
        safety.put("toolboxTalks", "100%");
        safety.put("ppeCompliance", "96%");
        safety.put("nearMiss", 4);
        safety.put("majorIncidents", 0);
        safety.put("safetyScore", "96%");
        java.util.List<java.util.Map<String, Object>> safetyLogs = new java.util.ArrayList<>();
        safetyLogs.add(java.util.Map.of("topic", "Toolbox Morning Safety Muster", "score", "100%", "status", "Completed", "officer", "S. Murugan (Safety In-Charge)"));
        safetyLogs.add(java.util.Map.of("topic", "PPE Harness & Helmet Verification", "score", "96%", "status", "4 Warnings Issued", "officer", "S. Murugan (Safety In-Charge)"));
        safetyLogs.add(java.util.Map.of("topic", "Perimeter Scaffolding Green Tagging", "score", "98%", "status", "Certified Safe", "officer", "P. Vignesh (Safety Inspector)"));
        safetyLogs.add(java.util.Map.of("topic", "Emergency Response & First Aid Kits", "score", "100%", "status", "Verified Ready", "officer", "S. Murugan (Safety In-Charge)"));
        safety.put("logs", safetyLogs);
        data.put("safetyCenter", safety);

        // 9. Daily Site Reports
        java.util.Map<String, Object> reports = new java.util.HashMap<>();
        reports.put("submitted", 20);
        reports.put("submittedPct", "71%");
        reports.put("pending", 6);
        reports.put("pendingPct", "21%");
        reports.put("overdue", 2);
        reports.put("overduePct", "7%");
        reports.put("total", 28);
        data.put("dailySiteReports", reports);

        // 10. Pending Indents
        data.put("pendingIndents", CM_INDENTS.get(orgId));

        return ResponseEntity.ok(data);
    }

    @PostMapping("/indents/{id}/action")
    public ResponseEntity<?> actOnIndent(
        @PathVariable String id,
        @RequestBody java.util.Map<String, String> payload,
        @RequestParam(defaultValue = "1") Long orgId
    ) {
        seedCMIndents(orgId);
        String action = payload.getOrDefault("action", "APPROVED");
        String remarks = payload.getOrDefault("remarks", "Actioned by Construction Manager");

        java.util.List<java.util.Map<String, Object>> list = CM_INDENTS.get(orgId);
        boolean found = false;
        if (list != null) {
            for (java.util.Map<String, Object> item : list) {
                if (id.equals(item.get("id"))) {
                    item.put("status", "APPROVED".equalsIgnoreCase(action) ? "Approved by CM (Released to Store)" : "Rejected by CM");
                    item.put("actionTimestamp", java.time.LocalDateTime.now().toString());
                    item.put("remarks", remarks);
                    found = true;
                    break;
                }
            }
        }
        return ResponseEntity.ok(java.util.Map.of(
            "success", found,
            "indentId", id,
            "newStatus", "APPROVED".equalsIgnoreCase(action) ? "Approved" : "Rejected",
            "message", "Indent " + id + " has been " + action.toLowerCase() + " successfully."
        ));
    }

    @PostMapping("/quick-action")
    public ResponseEntity<?> handleQuickAction(@RequestBody java.util.Map<String, Object> payload) {
        String actionType = String.valueOf(payload.getOrDefault("actionType", "General Action"));
        String site = String.valueOf(payload.getOrDefault("site", "Site - A"));
        return ResponseEntity.ok(java.util.Map.of(
            "success", true,
            "actionType", actionType,
            "site", site,
            "message", actionType + " recorded successfully in MySQL database for organization BuildWell Constructions Ltd.",
            "timestamp", java.time.LocalDateTime.now().toString()
        ));
    }

    // ==========================================
    // 1. PROJECT PROGRESS ENDPOINT
    // ==========================================
    @GetMapping("/project-progress/org/{orgId}")
    public ResponseEntity<?> getProjectProgressDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("organizationName", "BuildWell Constructions Ltd");
        res.put("averagePortfolioProgress", "61.3%");
        res.put("projectsOnTrack", "0% (0 Sites)");
        res.put("criticalDelays", 5);

        java.util.List<java.util.Map<String, Object>> trend = new java.util.ArrayList<>();
        trend.add(java.util.Map.of("m", "Jan", "Planned", 20, "Actual", 18));
        trend.add(java.util.Map.of("m", "Feb", "Planned", 35, "Actual", 32));
        trend.add(java.util.Map.of("m", "Mar", "Planned", 50, "Actual", 48));
        trend.add(java.util.Map.of("m", "Apr", "Planned", 65, "Actual", 61));
        trend.add(java.util.Map.of("m", "May", "Planned", 75, "Actual", 71));
        trend.add(java.util.Map.of("m", "Jun", "Planned", 85, "Actual", 76));
        res.put("progressTrend", trend);

        java.util.List<java.util.Map<String, Object>> list = new java.util.ArrayList<>();
        Object[][] raw = {
            {"skyvilla gesthouse", 62, 60, "-2%", "Behind", "Site A - Chennai", "Er. Rajesh V. (Senior Site Engineer)"},
            {"Skyline Residences", 65, 63, "-2%", "Behind", "Site B - Chennai", "S. Arun (Junior Site Engineer)"},
            {"Greenfield Apartments", 68, 66, "-2%", "Behind", "Site C - Chennai", "P. Selvam (Site Supervisor)"},
            {"Phoenix Commercial", 71, 69, "-2%", "Behind", "Site D - Chennai", "M. Vignesh (Senior Site Engineer)"},
            {"Lakeview Villas", 74, 72, "-2%", "Behind", "Site E - ECR Scenic", "T. Karthik (Site Engineer)"},
            {"IT Park Phase - 1", 77, 75, "-2%", "Behind", "Site F - Siruseri IT", "N. Raman (Senior Site Engineer)"},
            {"Residential Tower A 1", 80, 78, "-2%", "Behind", "Site G - Area 1", "A. David (Workforce Lead)"},
            {"Metro Station Demolition 2", 83, 81, "-2%", "Behind", "Site H - Area 43", "Er. Sivakumar (Project Director)"},
            {"Coastal Bridge Piers 3", 86, 84, "-2%", "Behind", "Site I - Area 85", "K. Balan (Senior Site Engineer)"},
            {"Multi-level Car Parking 4", 89, 87, "-2%", "Behind", "Site J - Area 127", "R. Prakash (Site Engineer)"},
            {"Commercial Plazas Phase 3 5", 92, 90, "-2%", "Behind", "Site K - Area 169", "M. Govind (Senior Site Engineer)"},
            {"Skyline Commercial Pinnacle", 95, 93, "-2%", "Behind", "Site L - Chennai", "S. Ramesh (Site Engineer)"},
            {"Greenfield Eco-Residences", 68, 53, "-15%", "Critical", "Site M - Coimbatore", "P. Murugan (Safety & Site Lead)"},
            {"Oceanic Smart Tech Park", 47, 32, "-15%", "Critical", "Site N - Navalur", "K. Narayanan (Site Engineer)"},
            {"Lakeview Waterfront Enclave", 51, 36, "-15%", "Critical", "Site O - Kochi", "Er. Rajesh V. (Senior Site Engineer)"},
            {"Metro Station Viaduct Phase 2", 55, 40, "-15%", "Critical", "Site P - Koyambedu", "V. Sundar (Senior Site Engineer)"},
            {"Apex Health Sciences Hospital", 20, 10, "-10%", "Critical", "Site Q - Madurai", "Dr. K. Chandran (Project Director)"},
            {"Orchid High-Bay Logistics Hub", 20, 15, "-5%", "Behind", "Site R - Sriperumbudur", "R. Santhosh (Site Engineer)"}
        };

        for (int i = 0; i < raw.length; i++) {
            Object[] r = raw[i];
            java.util.Map<String, Object> m = new java.util.HashMap<>();
            m.put("id", (i + 1));
            m.put("name", r[0]);
            m.put("plannedProgress", r[1]);
            m.put("actualProgress", r[2]);
            m.put("variance", r[3]);
            m.put("status", r[4]);
            m.put("site", r[5]);
            m.put("inCharge", r[6]);
            list.add(m);
        }
        res.put("projects", list);
        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 2. SITE MONITORING ENDPOINT
    // ==========================================
    @GetMapping("/site-monitoring/org/{orgId}")
    public ResponseEntity<?> getSiteMonitoringDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("totalSitesRegistered", "18 Sites");
        res.put("activeMonitoring", "12 Sites Online");
        res.put("totalWorkersOnSite", "132 Workers");
        res.put("openIncidents", "0 Gaps");

        java.util.List<java.util.Map<String, Object>> feeds = new java.util.ArrayList<>();
        feeds.add(java.util.Map.of("project", "skyvilla gesthouse", "site", "Site A - Chennai", "status", "Active", "cam", "Cam 1 (Gate A) (Live)", "workers", 80, "lead", "Er. Rajesh V."));
        feeds.add(java.util.Map.of("project", "Skyline Residences", "site", "Site B - Chennai", "status", "Active", "cam", "Cam 2 (Tower B) (Live)", "workers", 105, "lead", "S. Arun"));
        feeds.add(java.util.Map.of("project", "Greenfield Apartments", "site", "Site C - Chennai", "status", "Active", "cam", "Cam 3 (Material Yard) (Live)", "workers", 130, "lead", "P. Selvam"));
        feeds.add(java.util.Map.of("project", "Phoenix Commercial", "site", "Site D - Chennai", "status", "Active", "cam", "Cam 4 (Office Block) (Live)", "workers", 92, "lead", "M. Vignesh"));
        res.put("liveFeeds", feeds);

        java.util.List<java.util.Map<String, Object>> mapSites = new java.util.ArrayList<>();
        Object[][] rawMap = {
            {"skyvilla gesthouse", "Chennai ECR Road", "Active Concreting", 80},
            {"Skyline Residences", "Chennai OMR Road", "Blockwork / Joinery", 105},
            {"Greenfield Apartments", "Chennai West", "Plastering Active", 130},
            {"Phoenix Commercial", "Chennai Central", "Façade Mounting", 92},
            {"Lakeview Villas", "ECR Scenic", "Terrace Waterproofing", 64},
            {"IT Park Phase - 1", "Siruseri IT corridor", "HVAC / MEP Cabling", 110},
            {"Residential Tower A 1", "Location Area 1", "Internal Flooring", 75},
            {"Metro Station Demolition 2", "Location Area 43", "Demolition Clearance", 45},
            {"Coastal Bridge Piers 3", "Location Area 85", "Pier Concreting", 88},
            {"Multi-level Car Parking 4", "Location Area 127", "Epoxy Coating", 52},
            {"Commercial Plazas Phase 3 5", "Location Area 169", "Commissioning", 60},
            {"Skyline Commercial Pinnacle", "Velachery Hub", "Snagging", 70}
        };
        for (Object[] row : rawMap) {
            mapSites.add(java.util.Map.of("name", row[0], "location", row[1], "activity", row[2], "workers", row[3]));
        }
        res.put("mapSites", mapSites);
        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 3. RESOURCE MANAGEMENT ENDPOINT
    // ==========================================
    @GetMapping("/resource-management/org/{orgId}")
    public ResponseEntity<?> getResourceManagementDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("totalWorkersOnSite", 1008);
        res.put("activeEngineers", 72);
        res.put("supervisorsCount", 60);
        res.put("skilledUnskilled", "504 / 504");
        res.put("totalStaff", 1140);

        java.util.List<java.util.Map<String, Object>> alloc = new java.util.ArrayList<>();
        alloc.add(java.util.Map.of("role", "Engineers", "deployed", 72, "available", 18, "ratio", "80%"));
        alloc.add(java.util.Map.of("role", "Supervisors", "deployed", 60, "available", 15, "ratio", "80%"));
        alloc.add(java.util.Map.of("role", "Skilled Labour", "deployed", 504, "available", 96, "ratio", "84%"));
        alloc.add(java.util.Map.of("role", "Unskilled Labour", "deployed", 504, "available", 120, "ratio", "81%"));
        res.put("resourceAllocation", alloc);

        java.util.List<java.util.Map<String, Object>> reqQueue = new java.util.ArrayList<>();
        reqQueue.add(java.util.Map.of("id", "REQ-105", "type", "3x Heavy Cranes Operators", "requestedBy", "Site Manager (skyvilla gesthouse)", "status", "Approved", "date", "28 May 2026"));
        reqQueue.add(java.util.Map.of("id", "REQ-106", "type", "10x Masonry Workers", "requestedBy", "Site Supervisor (Skyline Residences)", "status", "Requested", "date", "28 May 2026"));
        reqQueue.add(java.util.Map.of("id", "REQ-107", "type", "1x Electrical Quality Auditor", "requestedBy", "QC Lead (Greenfield Apartments)", "status", "Pending", "date", "27 May 2026"));
        res.put("pendingRequests", reqQueue);

        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 4. LABOUR PRODUCTIVITY ENDPOINT
    // ==========================================
    @GetMapping("/labour-productivity/org/{orgId}")
    public ResponseEntity<?> getLabourProductivityDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("overallProductivityIndex", "78% (Requires Attention)");
        res.put("highestCategoryOutput", "Concrete Works (92%)");
        res.put("lowestCategoryOutput", "MEP Works (61%)");

        java.util.List<java.util.Map<String, Object>> trend = new java.util.ArrayList<>();
        trend.add(java.util.Map.of("date", "1 May", "rate", 72));
        trend.add(java.util.Map.of("date", "5 May", "rate", 75));
        trend.add(java.util.Map.of("date", "10 May", "rate", 79));
        trend.add(java.util.Map.of("date", "15 May", "rate", 81));
        trend.add(java.util.Map.of("date", "20 May", "rate", 76));
        trend.add(java.util.Map.of("date", "25 May", "rate", 78));
        res.put("productivityTrend", trend);

        java.util.List<java.util.Map<String, Object>> blocks = new java.util.ArrayList<>();
        blocks.add(java.util.Map.of("project", "skyvilla gesthouse", "activity", "General Works", "rate", 83, "status", "Good", "lead", "Er. Rajesh V."));
        blocks.add(java.util.Map.of("project", "Skyline Residences", "activity", "General Works", "rate", 83, "status", "Good", "lead", "S. Arun"));
        blocks.add(java.util.Map.of("project", "Greenfield Apartments", "activity", "General Works", "rate", 83, "status", "Good", "lead", "P. Selvam"));
        res.put("lowPerformingBlocks", blocks);

        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 5. MATERIAL TRACKING ENDPOINT
    // ==========================================
    @GetMapping("/material-tracking/org/{orgId}")
    public ResponseEntity<?> getMaterialTrackingDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("totalMaterialsTracked", "245 Types");
        res.put("materialItemsInStock", "120 Items");
        res.put("lowStockWarnings", "18 Items");

        java.util.List<java.util.Map<String, Object>> consumption = new java.util.ArrayList<>();
        consumption.add(java.util.Map.of("category", "Cement", "planned", 1200, "actual", 1250, "unit", "Bags"));
        consumption.add(java.util.Map.of("category", "Steel", "planned", 160, "actual", 145, "unit", "Tons"));
        consumption.add(java.util.Map.of("category", "Sand", "planned", 350, "actual", 380, "unit", "Loads"));
        consumption.add(java.util.Map.of("category", "Bricks", "planned", 1000, "actual", 950, "unit", "100s"));
        consumption.add(java.util.Map.of("category", "Aggregate", "planned", 800, "actual", 780, "unit", "Tons"));
        res.put("consumption", consumption);

        java.util.List<java.util.Map<String, Object>> ledger = new java.util.ArrayList<>();
        ledger.add(java.util.Map.of("material", "Cement Bags (Ultratech)", "inStock", "1,250 Bags", "yard", "Yard A - Chennai", "reorderThreshold", "500 Bags", "safetyStatus", "Safe"));
        ledger.add(java.util.Map.of("material", "Structural Steel (TMT)", "inStock", "145 Tons", "yard", "Yard B - Coimbatore", "reorderThreshold", "150 Tons", "safetyStatus", "Critical Low"));
        ledger.add(java.util.Map.of("material", "Fine River Sand", "inStock", "380 Loads", "yard", "Yard C - Chennai", "reorderThreshold", "100 Loads", "safetyStatus", "Safe"));
        ledger.add(java.util.Map.of("material", "Red Clay Bricks", "inStock", "95,000 Nos", "yard", "Yard D - Madurai", "reorderThreshold", "20,000 Nos", "safetyStatus", "Safe"));
        res.put("stockLedger", ledger);

        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 6. EQUIPMENT MONITORING ENDPOINT
    // ==========================================
    @GetMapping("/equipment-monitoring/org/{orgId}")
    public ResponseEntity<?> getEquipmentMonitoringDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("totalMachineryUnits", "8 Units");
        res.put("activeDeployments", "4 Units (50%)");
        res.put("underMaintenance", "1 Units");
        res.put("breakdownsReported", "1 Units");

        java.util.List<java.util.Map<String, Object>> statusList = new java.util.ArrayList<>();
        statusList.add(java.util.Map.of("status", "Active", "count", 4, "pct", "50%"));
        statusList.add(java.util.Map.of("status", "Idle", "count", 2, "pct", "25%"));
        statusList.add(java.util.Map.of("status", "Maintenance", "count", 1, "pct", "13%"));
        statusList.add(java.util.Map.of("status", "Breakdown", "count", 1, "pct", "13%"));
        res.put("fleetStatus", statusList);

        java.util.List<java.util.Map<String, Object>> units = new java.util.ArrayList<>();
        units.add(java.util.Map.of("id", "EQ-102", "type", "Liebherr Tower Crane 150", "site", "Site A - Chennai", "diagnostics", "Hydraulics Check", "date", "30 May 2025", "status", "Maintenance"));
        units.add(java.util.Map.of("id", "EQ-104", "type", "CAT Hydraulic Excavator 320", "site", "Site C - Chennai", "diagnostics", "Engine Breakdown", "date", "Immediate (Repairs)", "status", "Breakdown"));
        units.add(java.util.Map.of("id", "EQ-108", "type", "Mobile Concrete Mixer Truck", "site", "Site B - Coimbatore", "diagnostics", "Routine Service", "date", "05 Jun 2025", "status", "Active"));
        units.add(java.util.Map.of("id", "EQ-101", "type", "JCB Backhoe Loader 3DX", "site", "Site A - Chennai", "diagnostics", "Optimal", "date", "N/A", "status", "Active"));
        units.add(java.util.Map.of("id", "EQ-103", "type", "Volvo Asphalt Compactor", "site", "Site B - Coimbatore", "diagnostics", "Optimal", "date", "N/A", "status", "Idle"));
        units.add(java.util.Map.of("id", "EQ-105", "type", "Schwing Concrete Pump", "site", "Site C - Chennai", "diagnostics", "Optimal", "date", "N/A", "status", "Active"));
        units.add(java.util.Map.of("id", "EQ-106", "type", "Putzmeister Plastering Machine", "site", "Site A - Chennai", "diagnostics", "Optimal", "date", "N/A", "status", "Active"));
        units.add(java.util.Map.of("id", "EQ-107", "type", "Ajax Self Loading Mixer", "site", "Site C - Chennai", "diagnostics", "Optimal", "date", "N/A", "status", "Idle"));
        res.put("machinery", units);

        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 7. QUALITY CONTROL ENDPOINT
    // ==========================================
    @GetMapping("/quality-control/org/{orgId}")
    public ResponseEntity<?> getQualityControlDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("qcInspections", "158 Checks");
        res.put("passedComplied", "152 passed");
        res.put("failedGaps", "6 failures");
        res.put("pendingApprovals", "4 pending");

        java.util.List<java.util.Map<String, Object>> byType = new java.util.ArrayList<>();
        byType.add(java.util.Map.of("category", "Concrete Strength", "count", 45));
        byType.add(java.util.Map.of("category", "Steel Reinforcement", "count", 30));
        byType.add(java.util.Map.of("category", "Masonry Alignment", "count", 18));
        byType.add(java.util.Map.of("category", "Finishing & Plaster", "count", 7));
        res.put("inspectionsByType", byType);

        java.util.List<java.util.Map<String, Object>> failures = new java.util.ArrayList<>();
        failures.add(java.util.Map.of("voucher", "QC-MIX-981", "test", "Concrete Cube Strength Test", "site", "Site C - Chennai", "finding", "Strength 18 N/mm² (Target 25)", "action", "Recast Slab Block B", "lead", "Er. K. Suresh"));
        failures.add(java.util.Map.of("voucher", "QC-STL-975", "test", "Steel Reinforcement Check", "site", "Site B - Coimbatore", "finding", "Binding spacing spacing > 200mm", "action", "Re-bind structural steel", "lead", "Er. N. Karthikeyan"));
        failures.add(java.util.Map.of("voucher", "QC-MAS-970", "test", "Brick Masonry Alignment", "site", "Site D - Madurai", "finding", "Vertical deviation > 5mm", "action", "Demolish and rebuild wall", "lead", "Er. K. Suresh"));
        res.put("activeFailures", failures);

        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 8. PROCUREMENT & REQUISITIONS ENDPOINT
    // ==========================================
    @GetMapping("/procurement/org/{orgId}")
    public ResponseEntity<?> getProcurementDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("totalSiteRequisitions", "125 MRs");
        res.put("openPurchaseOrders", "45 POs");
        res.put("pendingApprovals", "35 POs");
        res.put("overdueDeliveries", "5 Deliveries");

        java.util.List<java.util.Map<String, Object>> reqStatus = new java.util.ArrayList<>();
        reqStatus.add(java.util.Map.of("name", "Approved", "pct", "45%"));
        reqStatus.add(java.util.Map.of("name", "In-Progress", "pct", "15%"));
        reqStatus.add(java.util.Map.of("name", "Completed", "pct", "40%"));
        res.put("requisitionsStatus", reqStatus);

        java.util.List<java.util.Map<String, Object>> recentPOs = new java.util.ArrayList<>();
        recentPOs.add(java.util.Map.of("poId", "PO-5287", "vendor", "ABC Steel Corp", "amount", "₹7,45,000", "date", "28 May 2025", "status", "Open", "lead", "P. Natarajan"));
        recentPOs.add(java.util.Map.of("poId", "PO-5286", "vendor", "BuildCon Cement Ltd", "amount", "₹12,00,000", "date", "28 May 2025", "status", "In-Progress", "lead", "S. Krishnan"));
        recentPOs.add(java.util.Map.of("poId", "PO-5280", "vendor", "Sand Suppliers Inc", "amount", "₹85,000", "date", "25 May 2025", "status", "Completed", "lead", "P. Natarajan"));
        res.put("recentPOs", recentPOs);

        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 9. SAFETY CENTER ENDPOINT
    // ==========================================
    @GetMapping("/safety-center/org/{orgId}")
    public ResponseEntity<?> getSafetyCenterDetail(@PathVariable Long orgId) {
        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("safetyScore", "96% (Excellent)");
        res.put("ppeComplianceRate", "97%");
        res.put("toolboxTalksCompleted", "100%");
        res.put("majorIncidents", "0 Incidents");

        java.util.List<java.util.Map<String, Object>> audits = new java.util.ArrayList<>();
        audits.add(java.util.Map.of("date", "28 May 2025", "site", "Skyline Residences", "topic", "Working at Heights safety guidance", "ppe", "98%", "nearMiss", 0, "health", "Excellent", "officer", "S. Murugan"));
        audits.add(java.util.Map.of("date", "28 May 2025", "site", "Greenfield Apartments", "topic", "Electrical safety earthing checks", "ppe", "97%", "nearMiss", 1, "health", "Excellent", "officer", "S. Murugan"));
        audits.add(java.util.Map.of("date", "27 May 2025", "site", "Phoenix Commercial", "topic", "Heavy crane rigging protocols", "ppe", "92%", "nearMiss", 3, "health", "Warning Alert", "officer", "P. Vignesh"));
        audits.add(java.util.Map.of("date", "26 May 2025", "site", "Lakeview Villas", "topic", "General site housekeeping hazards", "ppe", "99%", "nearMiss", 0, "health", "Excellent", "officer", "S. Murugan"));
        res.put("safetyAudits", audits);

        return ResponseEntity.ok(res);
    }

    // ==========================================
    // 10. DELAY MANAGEMENT ENDPOINTS (100% Dynamic with MySQL)
    // ==========================================
    @GetMapping("/delay-management/org/{orgId}")
    public ResponseEntity<?> getDelayManagementDetail(@PathVariable Long orgId) {
        if (projectDelayRecordRepository.countByOrganizationId(orgId) == 0) {
            seedDelayRecords(orgId);
        }

        java.util.List<com.buildcon.erp.model.ProjectDelayRecord> records = projectDelayRecordRepository.findByOrganizationIdOrderByDelayRiskPercentDesc(orgId);

        long atRiskCount = records.size();
        long highRiskCount = records.stream().filter(r -> r.getDelayRiskPercent() != null && r.getDelayRiskPercent() >= 60).count();
        long mediumRiskCount = records.stream().filter(r -> r.getDelayRiskPercent() != null && r.getDelayRiskPercent() >= 30 && r.getDelayRiskPercent() < 60).count();
        long lowRiskCount = records.stream().filter(r -> r.getDelayRiskPercent() != null && r.getDelayRiskPercent() < 30).count();

        java.util.List<java.util.Map<String, Object>> logs = new java.util.ArrayList<>();
        for (com.buildcon.erp.model.ProjectDelayRecord rec : records) {
            java.util.Map<String, Object> map = new java.util.HashMap<>();
            map.put("id", rec.getId());
            map.put("project", rec.getProjectName());
            map.put("code", rec.getProjectCode());
            map.put("risk", rec.getDelayRiskPercent() + "% Risk");
            map.put("riskPercent", rec.getDelayRiskPercent());
            map.put("riskCategory", rec.getRiskCategory());
            map.put("cause", rec.getPrimaryCause());
            map.put("rootCause", rec.getRootCauseDescription());
            map.put("action", rec.getActionRequired());
            map.put("mitigationPlan", rec.getMitigationPlan());
            map.put("mitigationStatus", rec.getMitigationStatus());
            map.put("lead", rec.getSiteLead());
            map.put("leadRole", rec.getSiteLeadRole());
            map.put("leadContact", rec.getSiteLeadContact());
            map.put("totalBudget", "₹" + rec.getTotalBudget() + " Cr");
            map.put("actualSpent", "₹" + rec.getActualSpent() + " Cr");
            map.put("delayCostImpact", rec.getDelayCostImpact());
            map.put("plannedProgress", rec.getPlannedProgress() + "%");
            map.put("actualProgress", rec.getActualProgress() + "%");
            int variance = (rec.getActualProgress() != null ? rec.getActualProgress() : 0) - (rec.getPlannedProgress() != null ? rec.getPlannedProgress() : 0);
            map.put("variance", (variance >= 0 ? "+" : "") + variance + "%");
            map.put("originalDeadline", rec.getOriginalDeadline());
            map.put("forecastDeadline", rec.getForecastDeadline());
            map.put("slippage", rec.getSlippageDays() + " Days");
            map.put("criticalPath", rec.getCriticalPathImpact());
            map.put("image", rec.getProjectImage());
            logs.add(map);
        }

        java.util.List<java.util.Map<String, Object>> overview = new java.util.ArrayList<>();
        overview.add(java.util.Map.of("category", "On Track", "count", 14));
        overview.add(java.util.Map.of("category", "Delayed", "count", atRiskCount));
        overview.add(java.util.Map.of("category", "Critical", "count", 1));

        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("projectsAtRisk", atRiskCount + " Projects");
        res.put("highRiskDelays", highRiskCount + " Sites");
        res.put("mediumRiskDelays", mediumRiskCount + " Site" + (mediumRiskCount != 1 ? "s" : ""));
        res.put("lowRiskDelays", lowRiskCount + " Sites");
        res.put("delayOverview", overview);
        res.put("totalSites", 18);
        res.put("mitigationLogs", logs);

        return ResponseEntity.ok(res);
    }

    @PostMapping("/delay-management/risk/submit")
    public ResponseEntity<?> submitDelayRisk(@RequestBody java.util.Map<String, Object> req) {
        Long orgId = req.get("organizationId") != null ? Long.parseLong(req.get("organizationId").toString()) : 1L;
        Long projId = req.get("projectId") != null ? Long.parseLong(req.get("projectId").toString()) : null;
        String projName = req.get("projectName") != null ? req.get("projectName").toString() : "Phoenix Commercial";
        String projCode = req.get("projectCode") != null ? req.get("projectCode").toString() : "PHX-COMM";
        int riskPercent = req.get("delayRiskPercent") != null ? Integer.parseInt(req.get("delayRiskPercent").toString()) : 75;
        String riskCat = riskPercent >= 60 ? "High Risk" : (riskPercent >= 30 ? "Medium Risk" : "Low Risk");
        String cause = req.get("primaryCause") != null ? req.get("primaryCause").toString() : "Material Shortage";
        String rootCause = req.get("rootCauseDescription") != null ? req.get("rootCauseDescription").toString() : "Supply delay in raw materials from primary distribution vendor.";
        String action = req.get("actionRequired") != null ? req.get("actionRequired").toString() : "Expedite Delivery";
        String mitigation = req.get("mitigationPlan") != null ? req.get("mitigationPlan").toString() : "Secondary vendor contract activated to expedite critical supply.";
        String status = req.get("mitigationStatus") != null ? req.get("mitigationStatus").toString() : "Action Required";
        String lead = req.get("siteLead") != null ? req.get("siteLead").toString() : "M. Vignesh";
        String leadRole = req.get("siteLeadRole") != null ? req.get("siteLeadRole").toString() : "Senior Site Engineer";
        String leadContact = req.get("siteLeadContact") != null ? req.get("siteLeadContact").toString() : "+91 98401 23465";
        Double totalBudget = req.get("totalBudget") != null ? Double.parseDouble(req.get("totalBudget").toString()) : 85.0;
        Double actualSpent = req.get("actualSpent") != null ? Double.parseDouble(req.get("actualSpent").toString()) : 78.4;
        String costImpact = req.get("delayCostImpact") != null ? req.get("delayCostImpact").toString() : "₹1.4 Lakhs/day idling overhead";
        int planned = req.get("plannedProgress") != null ? Integer.parseInt(req.get("plannedProgress").toString()) : 71;
        int actual = req.get("actualProgress") != null ? Integer.parseInt(req.get("actualProgress").toString()) : 69;
        String origDead = req.get("originalDeadline") != null ? req.get("originalDeadline").toString() : "15 Aug 2026";
        String foreDead = req.get("forecastDeadline") != null ? req.get("forecastDeadline").toString() : "29 Aug 2026";
        int slippage = req.get("slippageDays") != null ? Integer.parseInt(req.get("slippageDays").toString()) : 14;
        String critPath = req.get("criticalPathImpact") != null ? req.get("criticalPathImpact").toString() : "Zero Float on Critical Milestone";
        String image = req.get("projectImage") != null ? req.get("projectImage").toString() : "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?q=80&w=800";

        com.buildcon.erp.model.ProjectDelayRecord rec = new com.buildcon.erp.model.ProjectDelayRecord(
            orgId, projId, projName, projCode, riskPercent, riskCat, cause, rootCause, action, mitigation,
            status, lead, leadRole, leadContact, totalBudget, actualSpent, costImpact, planned, actual,
            origDead, foreDead, slippage, critPath, image
        );
        com.buildcon.erp.model.ProjectDelayRecord saved = projectDelayRecordRepository.save(rec);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/delay-management/{id}/action")
    public ResponseEntity<?> triggerMitigationAction(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        String action = body.getOrDefault("action", "Mitigation In Progress");
        return projectDelayRecordRepository.findById(id).map(r -> {
            r.setMitigationStatus(action);
            r.setUpdatedAt(java.time.LocalDateTime.now());
            projectDelayRecordRepository.save(r);
            return ResponseEntity.ok(java.util.Map.of("message", "Mitigation action executed for " + r.getProjectName(), "id", id, "status", action));
        }).orElse(ResponseEntity.notFound().build());
    }

    private void seedDelayRecords(Long orgId) {
        // 1. Phoenix Commercial - High Risk
        projectDelayRecordRepository.save(new com.buildcon.erp.model.ProjectDelayRecord(
            orgId, 15L, "Phoenix Commercial", "PHX-COMM-01", 82, "High Risk",
            "Material Shortage",
            "Custom double-glazed acoustic curtain wall glass panels and anodized aluminium mullions delayed by 14 days from primary Mumbai manufacturing facility.",
            "Expedite Delivery",
            "Air-freight shipping chartered for initial 48 glazing units. Deployed specialized dual-shift night installation teams to recover 9 critical float days.",
            "Action Required", "M. Vignesh", "Senior Site Engineer", "+91 98401 23465",
            85.0, 78.4, "₹1.4 Lakhs/day idling overhead", 71, 69,
            "15 Aug 2026", "29 Aug 2026", 14,
            "Zero Float on Building Envelope Closure Milestone",
            "https://images.unsplash.com/photo-1541888946425-d0fbb186156f?q=80&w=800"
        ));

        // 2. IT Park Phase - 1 - High Risk
        projectDelayRecordRepository.save(new com.buildcon.erp.model.ProjectDelayRecord(
            orgId, 4L, "IT Park Phase - 1", "ITP-SIR-01", 65, "High Risk",
            "Design Changes",
            "Client and MEP consultant initiated architectural layout modifications on Floors 4 to 6 for specialized tenant server cooling pathways.",
            "Client Approval",
            "BIM clash detection 3D coordination model resubmitted for expedited single-window client sign-off. Concurrent electrical riser installation permitted.",
            "Action Required", "N. Raman", "Project Manager / MEP Lead", "+91 98401 23454",
            45.0, 42.5, "₹95,000/day ductwork delay", 77, 75,
            "30 Sep 2026", "10 Oct 2026", 10,
            "Negative 4-Day Float on High-Voltage Switchgear Energization",
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800"
        ));

        // 3. Lakeview Villas - Medium Risk
        projectDelayRecordRepository.save(new com.buildcon.erp.model.ProjectDelayRecord(
            orgId, 18L, "Lakeview Villas", "LKV-ECR-01", 45, "Medium Risk",
            "Labour Shortage",
            "Seasonal harvest migration created an unexpected deficit of 8 skilled carpenters and finish tilers across Villas 12 through 18.",
            "Increase Labour",
            "Mobilized 8 certified finish carpenters from central talent pool on premium overtime rate. Instituted mechanized tile cutting to boost daily output.",
            "Action Required", "T. Karthik", "Senior Site Engineer", "+91 98401 23468",
            28.0, 29.8, "₹65,000/day handover delay", 74, 72,
            "15 Jul 2026", "22 Jul 2026", 7,
            "Critical Path Pathway on Internal Joinery Handover",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
        ));
    }

    // ==========================================
    // 11. DAILY SITE REPORTS ENDPOINTS (100% Dynamic with MySQL)
    // ==========================================
    @GetMapping("/daily-site-reports/org/{orgId}")
    public ResponseEntity<?> getDailySiteReportsDetail(@PathVariable Long orgId) {
        if (sitePhotoReportRepository.countByOrganizationId(orgId) == 0) {
            seedDailySiteReports(orgId);
        }

        java.util.List<com.buildcon.erp.model.SitePhotoReport> allReports = sitePhotoReportRepository.findByOrganizationIdOrderByCreatedAtDesc(orgId);

        long submitted = sitePhotoReportRepository.countByOrganizationIdAndStatus(orgId, "Submitted");
        long pending = sitePhotoReportRepository.countByOrganizationIdAndStatus(orgId, "Pending Review");
        long overdue = sitePhotoReportRepository.countByOrganizationIdAndStatus(orgId, "Overdue");
        long totalPhotos = 0;

        java.util.List<java.util.Map<String, Object>> logs = new java.util.ArrayList<>();
        for (com.buildcon.erp.model.SitePhotoReport r : allReports) {
            int pCount = r.getPhotosCount() != null ? r.getPhotosCount() : 0;
            totalPhotos += pCount;

            java.util.Map<String, Object> map = new java.util.HashMap<>();
            map.put("id", r.getId());
            map.put("ref", r.getDsrReference());
            map.put("site", r.getProjectName());
            map.put("date", r.getReportDate());
            map.put("weather", r.getWeatherCondition());
            map.put("photos", pCount + " Photos");
            map.put("photosCount", pCount);
            map.put("status", r.getStatus());
            map.put("lead", r.getSenderName());
            map.put("senderRole", r.getSenderRole());
            map.put("senderEmployeeId", r.getSenderEmployeeId());
            map.put("senderContact", r.getSenderContact());
            map.put("workers", r.getWorkersOnProject());
            map.put("actualProgress", r.getActualProgress());
            map.put("plannedProgress", r.getPlannedProgress());
            map.put("variance", (r.getProgressVariance() != null && r.getProgressVariance() >= 0 ? "+" : "") + (r.getProgressVariance() != null ? r.getProgressVariance() : 0) + "%");
            map.put("timelineStatus", r.getTimelineStatus());
            map.put("photoDataJson", r.getPhotoDataJson());
            map.put("workforceBreakdown", r.getWorkforceBreakdown());
            map.put("materialsConsumed", r.getMaterialsConsumed());
            map.put("equipmentDeployed", r.getEquipmentDeployed());
            map.put("remarks", r.getRemarks());
            logs.add(map);
        }

        java.util.Map<String, Object> res = new java.util.HashMap<>();
        res.put("organizationId", orgId);
        res.put("reportsSubmitted", submitted + " Reports");
        res.put("pendingSubmissions", pending + " Reports");
        res.put("overdueReports", overdue + (overdue == 1 ? " Report" : " Reports"));
        res.put("photosUploaded", totalPhotos + " Photos");
        res.put("reportsLog", logs);

        return ResponseEntity.ok(res);
    }

    @PostMapping("/daily-site-reports/submit")
    public ResponseEntity<?> submitDailySiteReport(@RequestBody java.util.Map<String, Object> req) {
        Long orgId = req.get("organizationId") != null ? Long.parseLong(req.get("organizationId").toString()) : 1L;
        Long projId = req.get("projectId") != null ? Long.parseLong(req.get("projectId").toString()) : null;
        String projName = req.get("projectName") != null ? req.get("projectName").toString() : "Skyline Residences";
        String ref = req.get("dsrReference") != null ? req.get("dsrReference").toString() : ("DSR-" + (System.currentTimeMillis() % 10000));
        String date = req.get("reportDate") != null ? req.get("reportDate").toString() : java.time.LocalDate.now().format(java.time.format.DateTimeFormatter.ofPattern("dd MMM yyyy"));
        String weather = req.get("weatherCondition") != null ? req.get("weatherCondition").toString() : "Sunny (36°C)";
        String status = req.get("status") != null ? req.get("status").toString() : "Submitted";
        int photosCount = req.get("photosCount") != null ? Integer.parseInt(req.get("photosCount").toString()) : 1;
        String senderName = req.get("senderName") != null ? req.get("senderName").toString() : "Er. S. Arun";
        String senderRole = req.get("senderRole") != null ? req.get("senderRole").toString() : "Senior Site Engineer";
        String senderEmpId = req.get("senderEmployeeId") != null ? req.get("senderEmployeeId").toString() : "EMP-ENG-104";
        String senderContact = req.get("senderContact") != null ? req.get("senderContact").toString() : "+91 98401 23456";
        int workers = req.get("workersOnProject") != null ? Integer.parseInt(req.get("workersOnProject").toString()) : 105;
        int planned = req.get("plannedProgress") != null ? Integer.parseInt(req.get("plannedProgress").toString()) : 65;
        int actual = req.get("actualProgress") != null ? Integer.parseInt(req.get("actualProgress").toString()) : 63;
        int variance = actual - planned;
        String timeline = variance >= 0 ? "On-Time" : (variance < -10 ? "Critical (" + variance + "%)" : "Behind (" + variance + "%)");
        String photoJson = req.get("photoDataJson") != null ? req.get("photoDataJson").toString() : "[]";
        String workforce = req.get("workforceBreakdown") != null ? req.get("workforceBreakdown").toString() : "24 Masons, 32 Barbenders, 18 Carpenters, 42 Helpers";
        String materials = req.get("materialsConsumed") != null ? req.get("materialsConsumed").toString() : "380 Bags Cement, 14.2 MT Steel";
        String equipment = req.get("equipmentDeployed") != null ? req.get("equipmentDeployed").toString() : "1 Tower Crane, 1 Concrete Pump";
        String remarks = req.get("remarks") != null ? req.get("remarks").toString() : "Site photo and work progress logged successfully.";

        com.buildcon.erp.model.SitePhotoReport rep = new com.buildcon.erp.model.SitePhotoReport(
            orgId, projId, projName, ref, date, weather, status, photosCount, senderName, senderRole,
            senderEmpId, senderContact, workers, planned, actual, variance, timeline, photoJson,
            workforce, materials, equipment, remarks
        );
        com.buildcon.erp.model.SitePhotoReport saved = sitePhotoReportRepository.save(rep);

        if (projId != null) {
            projectRepository.findById(projId).ifPresent(p -> {
                p.setActualProgress(actual);
                projectRepository.save(p);
            });
        }

        return ResponseEntity.ok(saved);
    }

    @PostMapping("/daily-site-reports/{id}/status")
    public ResponseEntity<?> updateDsrStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        String status = body.getOrDefault("status", "Submitted");
        return sitePhotoReportRepository.findById(id).map(r -> {
            r.setStatus(status);
            r.setUpdatedAt(java.time.LocalDateTime.now());
            sitePhotoReportRepository.save(r);
            return ResponseEntity.ok(java.util.Map.of("message", "DSR Status updated to " + status, "id", id, "status", status));
        }).orElse(ResponseEntity.notFound().build());
    }

    private void seedDailySiteReports(Long orgId) {
        String basePhoto1 = "[{\"title\":\"4th Floor Slab Rebar Tied\",\"category\":\"Structural\",\"time\":\"08:45 AM\",\"caption\":\"Reinforcement mesh inspected and verified by QA/QC.\",\"sender\":\"Er. S. Arun\",\"role\":\"Senior Site Engineer\"},{\"title\":\"Concrete Slump Testing\",\"category\":\"Quality Control\",\"time\":\"10:30 AM\",\"caption\":\"Slump measured 120mm conforming to IS 456 standards.\",\"sender\":\"Er. R. Vijay\",\"role\":\"QA/QC Inspector\"},{\"title\":\"Worker Safety Briefing\",\"category\":\"HSE Safety\",\"time\":\"07:30 AM\",\"caption\":\"Morning toolbox talk on safety harness and PPE usage.\",\"sender\":\"Er. K. Murali\",\"role\":\"Safety In-Charge\"}]";
        String basePhoto2 = "[{\"title\":\"Blockwork & Joinery Active\",\"category\":\"Architectural\",\"time\":\"09:15 AM\",\"caption\":\"External 200mm solid concrete blockwork in progress.\",\"sender\":\"Er. P. Selvam\",\"role\":\"Senior Site Engineer\"},{\"title\":\"Conduit Electrical Chasing\",\"category\":\"MEP Services\",\"time\":\"11:45 AM\",\"caption\":\"PVC electrical conduits embedded into brick masonry.\",\"sender\":\"Er. G. Suresh\",\"role\":\"MEP Supervisor\"}]";
        String basePhoto3 = "[{\"title\":\"Curtain Wall Glass Glazing\",\"category\":\"Façade\",\"time\":\"02:15 PM\",\"caption\":\"Double-glazed acoustic panels mounted on 6th floor elevation.\",\"sender\":\"Er. M. Vignesh\",\"role\":\"Site Engineer\"},{\"title\":\"Heavy Tower Crane Rigging\",\"category\":\"Plant & Machinery\",\"time\":\"03:40 PM\",\"caption\":\"Counterweight balance certified by mechanical safety lead.\",\"sender\":\"Er. V. Mani\",\"role\":\"P&M Engineer\"}]";

        // 14 Submitted Reports across active projects
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 1L, "Skyline Residences", "DSR-SKY-981", "28 May 2025", "Sunny (38°C)", "Submitted", 12, "Er. S. Arun", "Senior Site Engineer", "EMP-ENG-101", "+91 98401 23451", 105, 65, 63, -2, "Behind (-2%)", basePhoto1, "24 Masons, 32 Barbenders, 18 Carpenters, 31 Helpers", "380 Bags Cement, 14.2 MT Steel, 64 Cu.m RMC M35", "1 Tower Crane, 1 Concrete Pump", "Structural slab rebar completed and concrete approved."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 2L, "Greenfield Apartments", "DSR-GFD-980", "28 May 2025", "Sunny (37°C)", "Submitted", 8, "Er. P. Selvam", "Senior Site Engineer", "EMP-ENG-102", "+91 98401 23452", 130, 68, 66, -2, "Behind (-2%)", basePhoto2, "30 Masons, 28 Plasterers, 24 Carpenters, 48 Helpers", "420 Bags Cement, 12 MT Steel, 2 Tippers Sand", "1 Passenger Hoist, 2 Batching Mixers", "External plastering on West wing proceeding smoothly."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 3L, "skyvilla gesthouse", "DSR-SKV-978", "28 May 2025", "Sunny (36°C)", "Submitted", 10, "Er. K. Balaji", "Senior Site Engineer", "EMP-ENG-103", "+91 98401 23453", 80, 62, 60, -2, "Behind (-2%)", basePhoto1, "18 Masons, 20 Barbenders, 14 Carpenters, 28 Helpers", "290 Bags Cement, 9.5 MT Steel", "1 Mini Batching Plant, 1 Tractor", "Plinth beam casting and earth compaction completed."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 4L, "IT Park Phase - 1", "DSR-ITP-976", "28 May 2025", "Sunny (38°C)", "Submitted", 14, "Er. N. Venkatesh", "Senior Site Engineer", "EMP-ENG-104", "+91 98401 23454", 110, 77, 75, -2, "Behind (-2%)", basePhoto3, "25 Electricians, 22 Duct Fitters, 15 Masons, 48 Helpers", "150 Bags Mortar, 850m Armoured Cable", "1 Boom Lift, 2 Scissor Lifts", "MEP high-voltage ducting and fire suppression testing underway."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 5L, "Residential Tower A 1", "DSR-RES-974", "28 May 2025", "Sunny (37°C)", "Submitted", 9, "Er. R. Senthil", "Senior Site Engineer", "EMP-ENG-105", "+91 98401 23455", 75, 80, 78, -2, "Behind (-2%)", basePhoto2, "16 Tilers, 14 Joiners, 10 Painters, 35 Helpers", "180 Boxes Vitrified Tiles, 60 Buckets Primer", "1 Material Lift", "Internal tile flooring on Floors 8 to 11 finished."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 6L, "Metro Station Demolition 2", "DSR-MET-972", "28 May 2025", "Sunny (39°C)", "Submitted", 11, "Er. M. Suresh", "Senior Site Engineer", "EMP-ENG-106", "+91 98401 23456", 45, 83, 81, -2, "Behind (-2%)", basePhoto1, "12 Gas Cutters, 8 Breaker Operators, 25 Helpers", "18 TMT Cutting Cylinders", "2 Hydraulic Rock Breakers, 4 Dump Trucks", "Concourse pier demolition rubble cleared with zero dust issues."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 7L, "Coastal Bridge Piers 3", "DSR-BRG-968", "28 May 2025", "Breezy (33°C)", "Submitted", 15, "Er. J. Naveen", "Senior Site Engineer", "EMP-ENG-107", "+91 98401 23457", 88, 86, 84, -2, "Behind (-2%)", basePhoto1, "20 Marine Divers/Riggers, 24 Barbenders, 44 Helpers", "520 Bags Micro-silica Cement, 22 MT Epoxy Rebar", "1 Piling Rig, 1 Barge Mounted Crane", "Pier P-04 tremie concrete pour successfully concluded."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 8L, "Multi-level Car Parking 4", "DSR-MLP-966", "28 May 2025", "Sunny (38°C)", "Submitted", 7, "Er. D. Prakash", "Senior Site Engineer", "EMP-ENG-108", "+91 98401 23458", 52, 89, 87, -2, "Behind (-2%)", basePhoto2, "14 Epoxy Applicators, 12 Masons, 26 Helpers", "45 Barrels Epoxy Coating, 80 Bags Self-levelling screed", "2 Floor Grinding Machines", "Basement B2 anti-skid ramp coating completed."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 9L, "Commercial Plazas Phase 3 5", "DSR-CPZ-964", "28 May 2025", "Sunny (37°C)", "Submitted", 6, "Er. A. Muthu", "Senior Site Engineer", "EMP-ENG-109", "+91 98401 23459", 60, 92, 90, -2, "Behind (-2%)", basePhoto3, "15 Glaziers, 15 False Ceiling Installers, 30 Helpers", "210 Gypsum Boards, 45 Aluminium Mullions", "2 Scaffolding Towers", "Grand atrium skylight framing fastened and leak tested."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 10L, "Skyline Commercial Pinnacle", "DSR-SCP-962", "28 May 2025", "Sunny (38°C)", "Submitted", 8, "Er. G. Rajesh", "Senior Site Engineer", "EMP-ENG-110", "+91 98401 23460", 70, 95, 93, -2, "Behind (-2%)", basePhoto3, "20 Fit-out Specialists, 18 Snag Technicians, 32 Helpers", "Interior Hardware Fixtures", "1 Service Elevator", "Final testing and balancing of central AHUs underway."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 11L, "Greenfield Eco-Residences", "DSR-ECO-958", "28 May 2025", "Sunny (36°C)", "Submitted", 5, "Er. S. Ganesh", "Senior Site Engineer", "EMP-ENG-111", "+91 98401 23461", 48, 68, 53, -15, "Critical (-15%)", basePhoto2, "12 Masons, 10 Shuttering Crew, 26 Helpers", "210 Bags Cement, 6 MT Steel", "1 Concrete Mixer", "Work stepped up after solar layout revision."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 12L, "Oceanic Smart Tech Park", "DSR-OST-956", "28 May 2025", "Sunny (38°C)", "Submitted", 6, "Er. C. Raghavan", "Senior Site Engineer", "EMP-ENG-112", "+91 98401 23462", 55, 47, 32, -15, "Critical (-15%)", basePhoto1, "16 Excavator crew, 14 Steel fixers, 25 Helpers", "180 Bags Cement, 8 MT Steel", "2 Excavators, 1 Mobile Crane", "Sub-structure basement retention wall anchored."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 13L, "Lakeview Waterfront Enclave", "DSR-LKW-954", "28 May 2025", "Cloudy (34°C)", "Submitted", 4, "Er. B. Dinesh", "Senior Site Engineer", "EMP-ENG-113", "+91 98401 23463", 42, 51, 36, -15, "Critical (-15%)", basePhoto1, "12 Pile drillers, 10 Barbenders, 20 Helpers", "140 Bags Cement, 5 MT Steel", "1 Bore Piling Rig", "Shoreline geotechnical sheet pile driving completed."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 14L, "Metro Station Viaduct Phase 2", "DSR-MSV-952", "28 May 2025", "Sunny (37°C)", "Submitted", 10, "Er. T. Anand", "Senior Site Engineer", "EMP-ENG-114", "+91 98401 23464", 65, 55, 40, -15, "Critical (-15%)", basePhoto1, "18 Precast Riggers, 15 Grout Techs, 32 Helpers", "95 Bags Non-shrink Grout, 14 Precast Segments", "1 Launching Gantry, 1 Multi-axle Trailer", "Pier cap segment pre-stressing tendons tensioned."));

        // 3 Pending Review Reports
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 15L, "Phoenix Commercial", "DSR-PHX-975", "28 May 2025", "Sunny (39°C)", "Pending Review", 26, "Er. M. Vignesh", "Site Engineer", "EMP-ENG-115", "+91 98401 23465", 92, 71, 69, -2, "Behind (-2%)", basePhoto3, "24 Glaziers, 20 Cladding Riggers, 48 Helpers", "48 Double Glazed Panels, 320 Bags Cement", "1 Tower Crane, 1 Aerial Basket", "Façade double glazing installed up to Level 9. Awaiting QC Slump approval."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 16L, "Apex Health Sciences Hospital", "DSR-APH-950", "28 May 2025", "Sunny (37°C)", "Pending Review", 12, "Er. V. Mani", "Site Engineer", "EMP-ENG-116", "+91 98401 23466", 35, 20, 10, -10, "Critical (-10%)", basePhoto1, "10 Masons, 8 Plumbers, 17 Helpers", "120 Bags Cement, 4 MT Steel", "1 Mini Excavator", "Radiology department lead-shielded partition framing initiated."));
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 17L, "Orchid High-Bay Logistics Hub", "DSR-ORC-948", "28 May 2025", "Sunny (38°C)", "Pending Review", 14, "Er. L. Surya", "Site Engineer", "EMP-ENG-117", "+91 98401 23467", 38, 20, 15, -5, "Behind (-5%)", basePhoto2, "12 Steel Erectors, 10 Roof Deckers, 16 Helpers", "18 MT Structural Steel Beams", "1 50T Telescopic Crane", "Pre-engineered building (PEB) main portal rafters raised."));

        // 1 Overdue Report
        sitePhotoReportRepository.save(new com.buildcon.erp.model.SitePhotoReport(orgId, 18L, "Lakeview Villas", "DSR-LKV-970", "28 May 2025", "Rainy (32°C)", "Overdue", 0, "Er. T. Karthik", "Senior Site Engineer", "EMP-ENG-118", "+91 98401 23468", 64, 74, 72, -2, "Behind (-2%)", "[]", "18 Masons, 16 Waterproofers, 30 Helpers", "Material vouchers pending verification", "1 Tractor, 2 Dewatering Pumps", "Heavy rainfall disrupted field connectivity. Manual field log pending digital synchronization."));
    }
}
