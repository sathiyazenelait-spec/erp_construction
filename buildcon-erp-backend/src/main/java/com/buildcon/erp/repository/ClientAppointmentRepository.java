package com.buildcon.erp.repository;

import com.buildcon.erp.model.ClientAppointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClientAppointmentRepository extends JpaRepository<ClientAppointment, Long> {
    List<ClientAppointment> findByOrganizationIdOrderByIdDesc(Long organizationId);
    long countByOrganizationId(Long organizationId);
}
