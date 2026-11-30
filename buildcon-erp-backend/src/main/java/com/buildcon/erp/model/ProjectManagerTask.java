package com.buildcon.erp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "project_manager_tasks")
public class ProjectManagerTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "organization_id", nullable = false)
    private Long organizationId;

    @Column(name = "project_id")
    private Long projectId;

    @Column(name = "project_name", length = 150)
    private String projectName;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(name = "assigned_to", nullable = false, length = 100)
    private String assignedTo; // e.g. "Meenakshi (QS)", "Venkatesh (Procurement)", "Karthick (Senior Eng)", "Ramesh (Finance)", "site (Site Supervisor)"

    @Column(name = "assigned_role", length = 100)
    private String assignedRole; // "Quantity Surveyor", "Procurement Manager", "Senior Site Engineer", "Finance & Accounts", "Site Management"

    @Column(nullable = false, length = 50)
    private String status = "Pending"; // "Completed", "In Progress", "Pending"

    @Column(length = 50)
    private String priority = "Normal";

    @Column(name = "target_role_route", length = 100)
    private String targetRoleRoute; // "/quantity-surveyor", "/procurement-manager", "/senior-site-engineer", "/finance-accounts", "/site-management"

    @Column(length = 1000)
    private String remarks;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public ProjectManagerTask() {
    }

    public ProjectManagerTask(Long organizationId, Long projectId, String projectName, String title,
                              String assignedTo, String assignedRole, String status, String priority,
                              String targetRoleRoute, String remarks) {
        this.organizationId = organizationId;
        this.projectId = projectId;
        this.projectName = projectName;
        this.title = title;
        this.assignedTo = assignedTo;
        this.assignedRole = assignedRole;
        this.status = status;
        this.priority = priority;
        this.targetRoleRoute = targetRoleRoute;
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

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAssignedTo() {
        return assignedTo;
    }

    public void setAssignedTo(String assignedTo) {
        this.assignedTo = assignedTo;
    }

    public String getAssignedRole() {
        return assignedRole;
    }

    public void setAssignedRole(String assignedRole) {
        this.assignedRole = assignedRole;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public String getTargetRoleRoute() {
        return targetRoleRoute;
    }

    public void setTargetRoleRoute(String targetRoleRoute) {
        this.targetRoleRoute = targetRoleRoute;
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
