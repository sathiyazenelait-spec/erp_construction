package com.buildcon.erp.repository;

import com.buildcon.erp.model.PlatformQrConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlatformQrConfigRepository extends JpaRepository<PlatformQrConfig, Long> {
}
