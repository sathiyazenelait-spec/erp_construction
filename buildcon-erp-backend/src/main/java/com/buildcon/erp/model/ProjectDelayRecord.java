package com.buildcon.erp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "project_delay_records")
public class ProjectDelayRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "organization_id", nullable = false)
    private Long organizationId;

    @Column(name = "project_id")
    private Long projectId;

    @Column(name = "project_name", nullable = false, length = 150)
    private String projectName;

    @Column(name = "project_code", length = 50)
    private String projectCode;

    @Column(name = "delay_risk_percent")
    private Integer delayRiskPercent;

    @Column(name = "risk_category", length = 50)
    private String riskCategory; // "High Risk", "Medium Risk", "Low Risk", "Critical"

    @Column(name = "primary_cause", length = 150)
    private String primaryCause;

    @Column(name = "root_cause_description", length = 1000)
    private String rootCauseDescription;

    @Column(name = "action_required", length = 150)
    private String actionRequired;

    @Column(name = "mitigation_plan", length = 1000)
    private String mitigationPlan;

    @Column(name = "mitigation_status", length = 50)
    private String mitigationStatus = "Action Required"; // "Action Required", "Mitigation In Progress", "Resolved"

    @Column(name = "site_lead", length = 100)
    private String siteLead;

    @Column(name = "site_lead_role", length = 100)
    private String siteLeadRole; // "Senior Site Engineer", "Project Manager", etc.

    @Column(name = "site_lead_contact", length = 50)
    private String siteLeadContact;

    @Column(name = "total_budget")
    private Double totalBudget; // In Crores

    @Column(name = "actual_spent")
    private Double actualSpent; // In Crores

    @Column(name = "delay_cost_impact", length = 100)
    private String delayCostImpact;

    @Column(name = "planned_progress")
    private Integer plannedProgress;

    @Column(name = "actual_progress")
    private Integer actualProgress;

    @Column(name = "original_deadline", length = 50)
    private String originalDeadline;

    @Column(name = "forecast_deadline", length = 50)
    private String forecastDeadline;

    @Column(name = "slippage_days")
    private Integer slippageDays;

    @Column(name = "critical_path_impact", length = 255)
    private String criticalPathImpact;

    @Column(name = "project_image", length = 500)
    private String projectImage;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public ProjectDelayRecord() {
    }

    public ProjectDelayRecord(Long organizationId, Long projectId, String projectName, String projectCode,
                              Integer delayRiskPercent, String riskCategory, String primaryCause,
                              String rootCauseDescription, String actionRequired, String mitigationPlan,
                              String mitigationStatus, String siteLead, String siteLeadRole,
                              String siteLeadContact, Double totalBudget, Double actualSpent,
                              String delayCostImpact, Integer plannedProgress, Integer actualProgress,
                              String originalDeadline, String forecastDeadline, Integer slippageDays,
                              String criticalPathImpact, String projectImage) {
        this.organizationId = organizationId;
        this.projectId = projectId;
        this.projectName = projectName;
        this.projectCode = projectCode;
        this.delayRiskPercent = delayRiskPercent;
        this.riskCategory = riskCategory;
        this.primaryCause = primaryCause;
        this.rootCauseDescription = rootCauseDescription;
        this.actionRequired = actionRequired;
        this.mitigationPlan = mitigationPlan;
        this.mitigationStatus = mitigationStatus;
        this.siteLead = siteLead;
        this.siteLeadRole = siteLeadRole;
        this.siteLeadContact = siteLeadContact;
        this.totalBudget = totalBudget;
        this.actualSpent = actualSpent;
        this.delayCostImpact = delayCostImpact;
        this.plannedProgress = plannedProgress;
        this.actualProgress = actualProgress;
        this.originalDeadline = originalDeadline;
        this.forecastDeadline = forecastDeadline;
        this.slippageDays = slippageDays;
        this.criticalPathImpact = criticalPathImpact;
        this.projectImage = projectImage;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getOrganizationId() {
        return organizationId;
    }

    public void setOrganizationId(Long organizationId) {
        this.organizationId = organizationId;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getProjectCode() {
        return projectCode;
    }

    public void setProjectCode(String projectCode) {
        this.projectCode = projectCode;
    }

    public Integer getDelayRiskPercent() {
        return delayRiskPercent;
    }

    public void setDelayRiskPercent(Integer delayRiskPercent) {
        this.delayRiskPercent = delayRiskPercent;
    }

    public String getRiskCategory() {
        return riskCategory;
    }

    public void setRiskCategory(String riskCategory) {
        this.riskCategory = riskCategory;
    }

    public String getPrimaryCause() {
        return primaryCause;
    }

    public void setPrimaryCause(String primaryCause) {
        this.primaryCause = primaryCause;
    }

    public String getRootCauseDescription() {
        return rootCauseDescription;
    }

    public void setRootCauseDescription(String rootCauseDescription) {
        this.rootCauseDescription = rootCauseDescription;
    }

    public String getActionRequired() {
        return actionRequired;
    }

    public void setActionRequired(String actionRequired) {
        this.actionRequired = actionRequired;
    }

    public String getMitigationPlan() {
        return mitigationPlan;
    }

    public void setMitigationPlan(String mitigationPlan) {
        this.mitigationPlan = mitigationPlan;
    }

    public String getMitigationStatus() {
        return mitigationStatus;
    }

    public void setMitigationStatus(String mitigationStatus) {
        this.mitigationStatus = mitigationStatus;
    }

    public String getSiteLead() {
        return siteLead;
    }

    public void setSiteLead(String siteLead) {
        this.siteLead = siteLead;
    }

    public String getSiteLeadRole() {
        return siteLeadRole;
    }

    public void setSiteLeadRole(String siteLeadRole) {
        this.siteLeadRole = siteLeadRole;
    }

    public String getSiteLeadContact() {
        return siteLeadContact;
    }

    public void setSiteLeadContact(String siteLeadContact) {
        this.siteLeadContact = siteLeadContact;
    }

    public Double getTotalBudget() {
        return totalBudget;
    }

    public void setTotalBudget(Double totalBudget) {
        this.totalBudget = totalBudget;
    }

    public Double getActualSpent() {
        return actualSpent;
    }

    public void setActualSpent(Double actualSpent) {
        this.actualSpent = actualSpent;
    }

    public String getDelayCostImpact() {
        return delayCostImpact;
    }

    public void setDelayCostImpact(String delayCostImpact) {
        this.delayCostImpact = delayCostImpact;
    }

    public Integer getPlannedProgress() {
        return plannedProgress;
    }

    public void setPlannedProgress(Integer plannedProgress) {
        this.plannedProgress = plannedProgress;
    }

    public Integer getActualProgress() {
        return actualProgress;
    }

    public void setActualProgress(Integer actualProgress) {
        this.actualProgress = actualProgress;
    }

    public String getOriginalDeadline() {
        return originalDeadline;
    }

    public void setOriginalDeadline(String originalDeadline) {
        this.originalDeadline = originalDeadline;
    }

    public String getForecastDeadline() {
        return forecastDeadline;
    }

    public void setForecastDeadline(String forecastDeadline) {
        this.forecastDeadline = forecastDeadline;
    }

    public Integer getSlippageDays() {
        return slippageDays;
    }

    public void setSlippageDays(Integer slippageDays) {
        this.slippageDays = slippageDays;
    }

    public String getCriticalPathImpact() {
        return criticalPathImpact;
    }

    public void setCriticalPathImpact(String criticalPathImpact) {
        this.criticalPathImpact = criticalPathImpact;
    }

    public String getProjectImage() {
        return projectImage;
    }

    public void setProjectImage(String projectImage) {
        this.projectImage = projectImage;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}

