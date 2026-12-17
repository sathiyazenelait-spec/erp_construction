package com.buildcon.erp.repository;

import com.buildcon.erp.model.OrgAdmin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrgAdminRepository extends JpaRepository<OrgAdmin, Long> {
    Optional<OrgAdmin> findByUsername(String username);
    Optional<OrgAdmin> findByEmail(String email);
    List<OrgAdmin> findByOrganizationId(Long organizationId);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    void deleteByOrganizationId(Long organizationId);
}
