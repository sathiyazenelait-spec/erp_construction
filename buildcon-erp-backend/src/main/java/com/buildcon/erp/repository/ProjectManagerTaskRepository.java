package com.buildcon.erp.repository;

import com.buildcon.erp.model.ProjectManagerTask;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectManagerTaskRepository extends JpaRepository<ProjectManagerTask, Long> {
    List<ProjectManagerTask> findByOrganizationIdOrderByCreatedAtDesc(Long organizationId);
    List<ProjectManagerTask> findByOrganizationIdAndProjectIdOrderByCreatedAtDesc(Long organizationId, Long projectId);
    List<ProjectManagerTask> findByOrganizationIdAndAssignedRole(Long organizationId, String assignedRole);
    long countByOrganizationId(Long organizationId);
    long countByOrganizationIdAndStatus(Long organizationId, String status);
}
