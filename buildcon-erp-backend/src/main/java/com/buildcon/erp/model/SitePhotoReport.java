package com.buildcon.erp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "site_photo_reports")
public class SitePhotoReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "organization_id", nullable = false)
    private Long organizationId;

    @Column(name = "project_id")
    private Long projectId;

    @Column(name = "project_name", nullable = false, length = 150)
    private String projectName;

    @Column(name = "dsr_reference", nullable = false, length = 50)
    private String dsrReference;

    @Column(name = "report_date", length = 50)
    private String reportDate;

    @Column(name = "weather_condition", length = 100)
    private String weatherCondition;

    @Column(name = "status", length = 50)
    private String status; // "Submitted", "Pending Review", "Overdue"

    @Column(name = "photos_count")
    private Integer photosCount = 0;

    @Column(name = "sender_name", length = 100)
    private String senderName;

    @Column(name = "sender_role", length = 100)
    private String senderRole; // "Senior Site Engineer", "QA/QC Engineer", "Safety In-Charge", etc.

    @Column(name = "sender_employee_id", length = 50)
    private String senderEmployeeId;

    @Column(name = "sender_contact", length = 50)
    private String senderContact;

    @Column(name = "workers_on_project")
    private Integer workersOnProject = 0;

    @Column(name = "planned_progress")
    private Integer plannedProgress = 0;

    @Column(name = "actual_progress")
    private Integer actualProgress = 0;

    @Column(name = "progress_variance")
    private Integer progressVariance = 0;

    @Column(name = "timeline_status", length = 50)
    private String timelineStatus; // "Behind (-2%)", "Critical (-15%)", "On-Time"

    @Lob
    @Column(name = "photo_data_json", columnDefinition = "LONGTEXT")
    private String photoDataJson;

    @Column(name = "workforce_breakdown", length = 500)
    private String workforceBreakdown;

    @Column(name = "materials_consumed", length = 500)
    private String materialsConsumed;

    @Column(name = "equipment_deployed", length = 500)
    private String equipmentDeployed;

    @Column(name = "remarks", length = 1000)
    private String remarks;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public SitePhotoReport() {
    }

    public SitePhotoReport(Long organizationId, Long projectId, String projectName, String dsrReference,
                           String reportDate, String weatherCondition, String status, Integer photosCount,
                           String senderName, String senderRole, String senderEmployeeId, String senderContact,
                           Integer workersOnProject, Integer plannedProgress, Integer actualProgress,
                           Integer progressVariance, String timelineStatus, String photoDataJson,
                           String workforceBreakdown, String materialsConsumed, String equipmentDeployed,
                           String remarks) {
        this.organizationId = organizationId;
        this.projectId = projectId;
        this.projectName = projectName;
        this.dsrReference = dsrReference;
        this.reportDate = reportDate;
        this.weatherCondition = weatherCondition;
        this.status = status;
        this.photosCount = photosCount;
        this.senderName = senderName;
        this.senderRole = senderRole;
        this.senderEmployeeId = senderEmployeeId;
        this.senderContact = senderContact;
        this.workersOnProject = workersOnProject;
        this.plannedProgress = plannedProgress;
        this.actualProgress = actualProgress;
        this.progressVariance = progressVariance;
        this.timelineStatus = timelineStatus;
        this.photoDataJson = photoDataJson;
        this.workforceBreakdown = workforceBreakdown;
        this.materialsConsumed = materialsConsumed;
        this.equipmentDeployed = equipmentDeployed;
        this.remarks = remarks;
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

    public String getDsrReference() {
        return dsrReference;
    }

    public void setDsrReference(String dsrReference) {
        this.dsrReference = dsrReference;
    }

    public String getReportDate() {
        return reportDate;
    }

    public void setReportDate(String reportDate) {
        this.reportDate = reportDate;
    }

    public String getWeatherCondition() {
        return weatherCondition;
    }

    public void setWeatherCondition(String weatherCondition) {
        this.weatherCondition = weatherCondition;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Integer getPhotosCount() {
        return photosCount;
    }

    public void setPhotosCount(Integer photosCount) {
        this.photosCount = photosCount;
    }

    public String getSenderName() {
        return senderName;
    }

    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getSenderRole() {
        return senderRole;
    }

    public void setSenderRole(String senderRole) {
        this.senderRole = senderRole;
    }

    public String getSenderEmployeeId() {
        return senderEmployeeId;
    }

    public void setSenderEmployeeId(String senderEmployeeId) {
        this.senderEmployeeId = senderEmployeeId;
    }

    public String getSenderContact() {
        return senderContact;
    }

    public void setSenderContact(String senderContact) {
        this.senderContact = senderContact;
    }

    public Integer getWorkersOnProject() {
        return workersOnProject;
    }

    public void setWorkersOnProject(Integer workersOnProject) {
        this.workersOnProject = workersOnProject;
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

    public Integer getProgressVariance() {
        return progressVariance;
    }

    public void setProgressVariance(Integer progressVariance) {
        this.progressVariance = progressVariance;
    }

    public String getTimelineStatus() {
        return timelineStatus;
    }

    public void setTimelineStatus(String timelineStatus) {
        this.timelineStatus = timelineStatus;
    }

    public String getPhotoDataJson() {
        return photoDataJson;
    }

    public void setPhotoDataJson(String photoDataJson) {
        this.photoDataJson = photoDataJson;
    }

    public String getWorkforceBreakdown() {
        return workforceBreakdown;
    }

    public void setWorkforceBreakdown(String workforceBreakdown) {
        this.workforceBreakdown = workforceBreakdown;
    }

    public String getMaterialsConsumed() {
        return materialsConsumed;
    }

    public void setMaterialsConsumed(String materialsConsumed) {
        this.materialsConsumed = materialsConsumed;
    }

    public String getEquipmentDeployed() {
        return equipmentDeployed;
    }

    public void setEquipmentDeployed(String equipmentDeployed) {
        this.equipmentDeployed = equipmentDeployed;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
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
