package com.buildcon.erp.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Multi-tenant, project-scoped persistent MySQL storage for role sub-module records
 * (replacing any in-memory ConcurrentHashMaps or static mock configurations).
 */
@Entity
@Table(name = "org_role_records", indexes = {
    @Index(name = "idx_orr_org_role_mod", columnList = "organization_id, role_key, module_key"),
    @Index(name = "idx_orr_record_key", columnList = "record_key")
})
public class OrgRoleRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "organization_id", nullable = false)
    private Long organizationId;

    @Column(name = "project_id")
    private Long projectId;

    @Column(name = "project_name")
    private String projectName;

    @Column(name = "role_key", nullable = false, length = 80)
    private String roleKey;

    @Column(name = "module_key", nullable = false, length = 80)
    private String moduleKey;

    @Column(name = "record_key", length = 120)
    private String recordKey;

    @Lob
    @Column(name = "payload_json", columnDefinition = "LONGTEXT", nullable = false)
    private String payloadJson;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public OrgRoleRecord() {}

    public OrgRoleRecord(Long organizationId, Long projectId, String projectName,
                         String roleKey, String moduleKey, String recordKey, String payloadJson) {
        this.organizationId = organizationId;
        this.projectId = projectId;
        this.projectName = projectName;
        this.roleKey = roleKey;
        this.moduleKey = moduleKey;
        this.recordKey = recordKey;
        this.payloadJson = payloadJson;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getOrganizationId() { return organizationId; }
    public void setOrganizationId(Long organizationId) { this.organizationId = organizationId; }

    public Long getProjectId() { return projectId; }
    public void setProjectId(Long projectId) { this.projectId = projectId; }

    public String getProjectName() { return projectName; }
    public void setProjectName(String projectName) { this.projectName = projectName; }

    public String getRoleKey() { return roleKey; }
    public void setRoleKey(String roleKey) { this.roleKey = roleKey; }

    public String getModuleKey() { return moduleKey; }
    public void setModuleKey(String moduleKey) { this.moduleKey = moduleKey; }

    public String getRecordKey() { return recordKey; }
    public void setRecordKey(String recordKey) { this.recordKey = recordKey; }

    public String getPayloadJson() { return payloadJson; }
    public void setPayloadJson(String payloadJson) {
        this.payloadJson = payloadJson;
        this.updatedAt = LocalDateTime.now();
    }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
