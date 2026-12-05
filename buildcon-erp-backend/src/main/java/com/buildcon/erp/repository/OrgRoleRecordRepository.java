package com.buildcon.erp.repository;

import com.buildcon.erp.model.OrgRoleRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrgRoleRecordRepository extends JpaRepository<OrgRoleRecord, Long> {
    List<OrgRoleRecord> findByOrganizationIdAndRoleKeyAndModuleKey(Long organizationId, String roleKey, String moduleKey);
    List<OrgRoleRecord> findByOrganizationIdAndRoleKey(Long organizationId, String roleKey);
    Optional<OrgRoleRecord> findFirstByOrganizationIdAndRoleKeyAndModuleKeyAndRecordKey(
        Long organizationId, String roleKey, String moduleKey, String recordKey
    );
    Optional<OrgRoleRecord> findFirstByRoleKeyAndModuleKeyAndRecordKey(
        String roleKey, String moduleKey, String recordKey
    );
    List<OrgRoleRecord> findByOrganizationIdAndProjectIdAndRoleKeyAndModuleKey(
        Long organizationId, Long projectId, String roleKey, String moduleKey
    );
}
