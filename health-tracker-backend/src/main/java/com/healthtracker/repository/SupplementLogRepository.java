package com.healthtracker.repository;

import com.healthtracker.entity.SupplementLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SupplementLogRepository extends JpaRepository<SupplementLog, Long> {
}
