package com.buildcon.erp.repository;

import com.buildcon.erp.model.PaymentTransaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentTransactionRepository extends JpaRepository<PaymentTransaction, Long> {
    List<PaymentTransaction> findAllByOrderByCreatedAtDesc();
    List<PaymentTransaction> findByOrganizationIdOrderByCreatedAtDesc(Long organizationId);
    boolean existsByUtrNumberIgnoreCase(String utrNumber);
    Optional<PaymentTransaction> findByOrderId(String orderId);
}
