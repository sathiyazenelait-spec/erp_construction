package com.buildcon.erp.repository;

import com.buildcon.erp.model.LabourAttendanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LabourAttendanceRecordRepository extends JpaRepository<LabourAttendanceRecord, Long> {
    List<LabourAttendanceRecord> findByOrganizationIdOrderByIdDesc(Long organizationId);
    long countByOrganizationId(Long organizationId);
}
