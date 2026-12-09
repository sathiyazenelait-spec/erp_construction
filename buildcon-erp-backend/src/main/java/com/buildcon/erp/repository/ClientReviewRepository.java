package com.buildcon.erp.repository;

import com.buildcon.erp.model.ClientReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClientReviewRepository extends JpaRepository<ClientReview, Long> {
    List<ClientReview> findByOrganizationIdOrderByIdDesc(Long organizationId);
}
