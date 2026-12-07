package com.buildcon.erp.controller;

import com.buildcon.erp.model.QuantitySurveyor;
import com.buildcon.erp.model.Organization;
import com.buildcon.erp.model.Project;
import com.buildcon.erp.model.DashboardShellConfig;
import com.buildcon.erp.repository.QuantitySurveyorRepository;
import com.buildcon.erp.repository.DashboardShellConfigRepository;
import com.buildcon.erp.repository.OrganizationRepository;
import com.buildcon.erp.repository.ProjectRepository;
import com.buildcon.erp.payload.request.GenericSignupRequest;
import com.buildcon.erp.payload.response.MessageResponse;
import com.buildcon.erp.service.QuantitySurveyorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/quantity-surveyor")
public class QuantitySurveyorController {

    @Autowired
    private QuantitySurveyorService service;

    @Autowired
    private QuantitySurveyorRepository quantitySurveyorRepository;

    @Autowired
    private DashboardShellConfigRepository dashboardShellConfigRepository;

    @Autowired
    private OrganizationRepository organizationRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private com.buildcon.erp.service.OrgRoleRecordService orgRoleRecordService;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody GenericSignupRequest request) {
        QuantitySurveyor res = service.register(request);
        return ResponseEntity.ok(new MessageResponse("Registered successfully with ID: " + res.getId()));
    }

    private String currentHeaderDate() {
        return java.time.LocalDate.now().format(java.time.format.DateTimeFormatter.ofPattern("dd MMMM yyyy, EEEE"));
    }

    private void seedQSData(Long orgId) {
        boolean isDefaultOrg = (orgId != null && orgId == 1L);
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "header_date", currentHeaderDate(), orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "sidebar_menus", "Cost Control Center|BOQ Management|Quantity Tracking|Budget vs Actual|Measurement Book|Client Billing|Subcontractor Billing|Variation Orders|Rate Analysis|Cost Forecasting|Claims Management|AI Cost Assistant|Settings", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "ai_suggestions", "Predict final project cost.|Which item exceeds budget?|Material wastage analysis.|Profitability forecast.", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "boq_value", isDefaultOrg ? "₹12.5 Cr" : "₹0.0 Cr", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "executed_work", isDefaultOrg ? "₹7.2 Cr" : "₹0.0 Cr", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "remaining_balance", isDefaultOrg ? "₹5.3 Cr" : "₹0.0 Cr", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "earthwork", isDefaultOrg ? "450 m³" : "0 m³", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "concrete_rcc", isDefaultOrg ? "1,200 m³" : "0 m³", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "brickwork", isDefaultOrg ? "8,500 Sq.Ft" : "0 Sq.Ft", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "vo_pending", isDefaultOrg ? "8" : "0", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "vo_approved", isDefaultOrg ? "4" : "0", orgId));
        dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", "vo_total_value", isDefaultOrg ? "₹18 Lakhs" : "₹0", orgId));
    }

    @GetMapping("/dashboard/org/{orgId}")
    public ResponseEntity<?> getDashboard(
            @PathVariable Long orgId,
            @RequestParam(required = false) String projectName) {
        Optional<Organization> orgOpt = organizationRepository.findById(orgId);
        String orgName = orgOpt.map(Organization::getName).filter(n -> !n.isBlank()).orElse("BuildWell");

        String profileName = "Meenakshi Sundaram";
        String profileEmail = "qs@buildcon.com";
        String avatarInitials = "MS";
        java.util.List<QuantitySurveyor> qsUsers = quantitySurveyorRepository.findByOrganizationId(orgId);
        if (!qsUsers.isEmpty()) {
            QuantitySurveyor qs = qsUsers.get(0);
            profileName = qs.getUsername();
            profileEmail = qs.getEmail();
            avatarInitials = qs.getAvatarInitials();
            if (avatarInitials == null || avatarInitials.isBlank()) {
                String initials = java.util.Arrays.stream(qs.getUsername().split(" "))
                    .filter(n -> !n.isEmpty())
                    .map(n -> String.valueOf(n.charAt(0)))
                    .collect(java.util.stream.Collectors.joining(""))
                    .toUpperCase();
                if (initials.length() > 2) {
                    initials = initials.substring(0, 2);
                }
                avatarInitials = initials.isEmpty() ? "MS" : initials;
                qs.setAvatarInitials(avatarInitials);
                quantitySurveyorRepository.save(qs);
            }
        }

        java.util.List<Project> projects = projectRepository.findByOrganizationId(orgId);
        if (projects.isEmpty() && orgId != null && orgId == 1L) {
            projectRepository.save(new Project("Skyline Residences", "Location A", 100000000.0, java.time.LocalDate.now(), java.time.LocalDate.now().plusYears(1), orgId));
            projectRepository.save(new Project("Greenfield Apartments", "Location B", 50000000.0, java.time.LocalDate.now(), java.time.LocalDate.now().plusYears(1), orgId));
            projects = projectRepository.findByOrganizationId(orgId);
        }

        java.util.List<DashboardShellConfig> configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "quantity-surveyor");
        if (configs.isEmpty()) {
            seedQSData(orgId);
            configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "quantity-surveyor");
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

        // Project-wise dynamic calculation
        Project targetProject = null;
        if (projectName != null && !projectName.trim().isEmpty() && !"All Projects".equalsIgnoreCase(projectName)) {
            for (Project p : projects) {
                if (p.getName().equalsIgnoreCase(projectName.trim())) {
                    targetProject = p;
                    break;
                }
            }
        }

        double totalBudget = targetProject != null ? (targetProject.getBudget() != null ? targetProject.getBudget() : 10000000.0)
                : projects.stream().mapToDouble(p -> p.getBudget() != null ? p.getBudget() : 0.0).sum();
        if (totalBudget <= 0 && (orgId == null || orgId == 1L)) totalBudget = 581000000.0; // ₹58.1 Cr default

        double execFactor = targetProject != null ? 0.62 : 0.58;
        double executedVal = totalBudget * execFactor;
        double remainingVal = totalBudget - executedVal;

        String formattedBoq = String.format("₹%.2f Cr", totalBudget / 10000000.0);
        String formattedExec = String.format("₹%.2f Cr", executedVal / 10000000.0);
        String formattedRem = String.format("₹%.2f Cr", remainingVal / 10000000.0);

        int earthworkM3 = (int) (totalBudget / 250000.0);
        int concreteM3 = (int) (totalBudget / 800000.0);
        int brickworkSqFt = (int) (totalBudget / 120000.0);

        response.put("boq_value", formattedBoq);
        response.put("executed_work", formattedExec);
        response.put("remaining_balance", formattedRem);
        response.put("earthwork", String.format("%,d m³", earthworkM3));
        response.put("concrete_rcc", String.format("%,d m³", concreteM3));
        response.put("brickwork", String.format("%,d Sq.Ft", brickworkSqFt));

        int voPendingCount = totalBudget <= 0 ? 0 : (targetProject != null ? 3 : 8);
        int voApprovedCount = totalBudget <= 0 ? 0 : (targetProject != null ? 2 : 4);
        double voValue = targetProject != null ? (totalBudget * 0.02) : (totalBudget * 0.035);
        response.put("vo_pending", String.valueOf(voPendingCount));
        response.put("vo_approved", String.valueOf(voApprovedCount));
        response.put("vo_total_value", String.format("₹%.2f Lakhs", voValue / 100000.0));

        String targetPName = targetProject != null ? targetProject.getName() : "All Projects";

        // Detailed Line Items stored/loaded from MySQL (Org + Project wise)
        java.util.List<java.util.Map<String, Object>> boqBreakdown = orgRoleRecordService.getListByProject(
                orgId, "QUANTITY_SURVEYOR", "BOQ_ITEMS",
                targetProject != null ? targetProject.getId() : null, targetPName, () -> {
            java.util.List<java.util.Map<String, Object>> seed = new java.util.ArrayList<>();
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "BOQ-01", "projectName", targetPName, "itemCode", "BOQ-01", "description", "Substructure Excavation & Earthwork", "totalQty", earthworkM3 + " m³", "rate", "₹450/m³", "executedQty", (int)(earthworkM3 * 0.85) + " m³", "amount", String.format("₹%.2f L", (earthworkM3 * 450.0)/100000.0))));
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "BOQ-02", "projectName", targetPName, "itemCode", "BOQ-02", "description", "Plain Cement Concrete (PCC 1:4:8)", "totalQty", (int)(concreteM3 * 0.25) + " m³", "rate", "₹5,200/m³", "executedQty", (int)(concreteM3 * 0.25) + " m³", "amount", String.format("₹%.2f L", ((concreteM3 * 0.25) * 5200.0)/100000.0))));
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "BOQ-03", "projectName", targetPName, "itemCode", "BOQ-03", "description", "RCC M35 Columns, Beams & Slabs", "totalQty", concreteM3 + " m³", "rate", "₹8,400/m³", "executedQty", (int)(concreteM3 * 0.60) + " m³", "amount", String.format("₹%.2f L", (concreteM3 * 8400.0)/100000.0))));
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "BOQ-04", "projectName", targetPName, "itemCode", "BOQ-04", "description", "AAC Block Masonry & Joint Mortar", "totalQty", brickworkSqFt + " Sq.Ft", "rate", "₹145/Sq.Ft", "executedQty", (int)(brickworkSqFt * 0.50) + " Sq.Ft", "amount", String.format("₹%.2f L", (brickworkSqFt * 145.0)/100000.0))));
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "BOQ-05", "projectName", targetPName, "itemCode", "BOQ-05", "description", "Structural Steel & Fe550D Rebar", "totalQty", (int)(concreteM3 * 0.08) + " MT", "rate", "₹68,000/MT", "executedQty", (int)(concreteM3 * 0.05) + " MT", "amount", String.format("₹%.2f L", ((concreteM3 * 0.08) * 68000.0)/100000.0))));
            return seed;
        });
        response.put("boqBreakdown", boqBreakdown);

        java.util.List<java.util.Map<String, Object>> variationOrdersList = orgRoleRecordService.getListByProject(
                orgId, "QUANTITY_SURVEYOR", "VARIATION_ORDERS",
                targetProject != null ? targetProject.getId() : null, targetPName, () -> {
            java.util.List<java.util.Map<String, Object>> seed = new java.util.ArrayList<>();
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "VO-01", "projectName", targetPName, "voNumber", "VO-2026-001", "title", "Additional Pile Foundation depth due to soil stratum shift", "requestedBy", "Site Management", "status", "Approved", "costImpact", "₹6.80 Lakhs", "scheduleImpact", "+4 Days")));
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "VO-02", "projectName", targetPName, "voNumber", "VO-2026-002", "title", "Switch to Low-E Double Glazed façade specification", "requestedBy", "Client Architect", "status", "Pending", "costImpact", "₹11.20 Lakhs", "scheduleImpact", "+7 Days")));
            seed.add(new java.util.HashMap<>(java.util.Map.of("id", "VO-03", "projectName", targetPName, "voNumber", "VO-2026-003", "title", "Additional basement sumps & storm water discharge pumps", "requestedBy", "MEP Consultant", "status", "Under Review", "costImpact", "₹4.50 Lakhs", "scheduleImpact", "+2 Days")));
            return seed;
        });
        response.put("variationOrdersList", variationOrdersList);

        return ResponseEntity.ok(response);
    }

    @PostMapping("/boq/org/{orgId}")
    public ResponseEntity<?> addBoqItem(@PathVariable Long orgId, @RequestBody java.util.Map<String, Object> payload) {
        String code = String.valueOf(payload.getOrDefault("itemCode", "BOQ-" + (System.currentTimeMillis() % 1000)));
        payload.put("id", code);
        String pName = payload.get("projectName") != null ? String.valueOf(payload.get("projectName")) : "All Projects";
        orgRoleRecordService.addListItem(orgId, null, pName, "QUANTITY_SURVEYOR", "BOQ_ITEMS", code, payload);
        return ResponseEntity.ok(payload);
    }

    @PostMapping("/variation/org/{orgId}")
    public ResponseEntity<?> addVariationOrder(@PathVariable Long orgId, @RequestBody java.util.Map<String, Object> payload) {
        String voNum = String.valueOf(payload.getOrDefault("voNumber", "VO-" + (System.currentTimeMillis() % 10000)));
        payload.put("id", voNum);
        String pName = payload.get("projectName") != null ? String.valueOf(payload.get("projectName")) : "All Projects";
        orgRoleRecordService.addListItem(orgId, null, pName, "QUANTITY_SURVEYOR", "VARIATION_ORDERS", voNum, payload);
        return ResponseEntity.ok(payload);
    }

    @PutMapping("/profile/update")
    public ResponseEntity<?> updateProfile(@RequestBody java.util.Map<String, String> payload) {
        String username = payload.get("username");
        String email = payload.get("email");
        Long orgId = payload.containsKey("organizationId") ? Long.parseLong(payload.get("organizationId")) : null;

        if (orgId == null) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: organizationId is required."));
        }

        java.util.List<QuantitySurveyor> qsUsers = quantitySurveyorRepository.findByOrganizationId(orgId);
        if (!qsUsers.isEmpty()) {
            QuantitySurveyor qs = qsUsers.get(0);
            if (username != null && !username.isBlank()) qs.setUsername(username);
            if (email != null && !email.isBlank()) qs.setEmail(email);
            String avatarInitials = payload.get("avatarInitials");
            if (avatarInitials != null && !avatarInitials.isBlank()) qs.setAvatarInitials(avatarInitials);
            quantitySurveyorRepository.save(qs);
        }

        String[] configKeys = {
            "sidebar_menus", "ai_suggestions", "boq_value", "executed_work", "remaining_balance",
            "earthwork", "concrete_rcc", "brickwork", "vo_pending", "vo_approved", "vo_total_value"
        };

        for (String key : configKeys) {
            String val = payload.get(key);
            if (val != null && !val.isBlank()) {
                java.util.List<DashboardShellConfig> configs = dashboardShellConfigRepository.findByOrganizationIdAndDashboardType(orgId, "quantity-surveyor");
                boolean found = false;
                for (DashboardShellConfig c : configs) {
                    if (c.getConfigKey().equals(key)) {
                        c.setConfigValue(val);
                        dashboardShellConfigRepository.save(c);
                        found = true;
                    }
                }
                if (!found) {
                    dashboardShellConfigRepository.save(new DashboardShellConfig("quantity-surveyor", key, val, orgId));
                }
            }
        }

        return ResponseEntity.ok(new MessageResponse("Configurations updated successfully."));
    }

    @PostMapping("/ai-chat")
    public ResponseEntity<?> aiChat(@RequestBody java.util.Map<String, String> payload) {
        String msg = payload.get("message");
        String orgIdStr = payload.get("organizationId");
        String cleanMsg = msg != null ? msg.toLowerCase() : "";

        String profileName = "Quantity Surveyor";
        if (orgIdStr != null) {
            try {
                Long orgId = Long.parseLong(orgIdStr);
                java.util.List<QuantitySurveyor> qsUsers = quantitySurveyorRepository.findByOrganizationId(orgId);
                if (!qsUsers.isEmpty()) {
                    profileName = qsUsers.get(0).getUsername();
                }
            } catch (NumberFormatException ignored) {}
        }

        if (msg != null) {
            try {
                java.net.http.HttpClient client = java.net.http.HttpClient.newHttpClient();
                java.util.Map<String, Object> reqBody = java.util.Map.of(
                    "message", msg,
                    "role", "quantity-surveyor",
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

        String response = "Current BOQ balance stands at ₹5.3 Cr. Steel wastage rate on slab reinforcement is 4.8%. Estimated cost to complete is ₹12.65 Cr based on materials index shifts.";
        if (cleanMsg.contains("profitable")) {
            response = "The Villa Community project in Coimbatore currently registers the lowest margins (18.6%) due to a ₹1.8 Cr cost overrun.";
        }
        return ResponseEntity.ok(java.util.Map.of("response", response));
    }
}

