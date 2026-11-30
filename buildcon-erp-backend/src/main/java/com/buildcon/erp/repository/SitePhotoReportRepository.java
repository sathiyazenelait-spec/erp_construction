package com.buildcon.erp.repository;

import com.buildcon.erp.model.SitePhotoReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SitePhotoReportRepository extends JpaRepository<SitePhotoReport, Long> {
    List<SitePhotoReport> findByOrganizationIdOrderByCreatedAtDesc(Long organizationId);
    List<SitePhotoReport> findByOrganizationIdAndStatusOrderByCreatedAtDesc(Long organizationId, String status);
    Optional<SitePhotoReport> findByDsrReference(String dsrReference);
    long countByOrganizationIdAndStatus(Long organizationId, String status);
    long countByOrganizationId(Long organizationId);
}
