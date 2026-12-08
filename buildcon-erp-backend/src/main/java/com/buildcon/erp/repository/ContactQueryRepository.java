package com.buildcon.erp.repository;

import com.buildcon.erp.model.ContactQuery;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ContactQueryRepository extends JpaRepository<ContactQuery, Long> {
    List<ContactQuery> findAllByOrderByCreatedAtDesc();
}
