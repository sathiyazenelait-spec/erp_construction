package com.buildcon.erp.repository;

import com.buildcon.erp.model.ComplaintFeedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintFeedbackRepository extends JpaRepository<ComplaintFeedback, Long> {
    List<ComplaintFeedback> findByOrganizationIdOrderByIdDesc(Long organizationId);
    long countByOrganizationId(Long organizationId);
}
