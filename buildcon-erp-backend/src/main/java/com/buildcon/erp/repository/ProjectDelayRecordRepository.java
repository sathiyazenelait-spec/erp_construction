package com.buildcon.erp.repository;

import com.buildcon.erp.model.ProjectDelayRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectDelayRecordRepository extends JpaRepository<ProjectDelayRecord, Long> {
    List<ProjectDelayRecord> findByOrganizationIdOrderByDelayRiskPercentDesc(Long organizationId);
    List<ProjectDelayRecord> findByOrganizationIdAndRiskCategory(Long organizationId, String riskCategory);
    Optional<ProjectDelayRecord> findByProjectName(String projectName);
    long countByOrganizationId(Long organizationId);
    long countByOrganizationIdAndRiskCategory(Long organizationId, String riskCategory);
}

