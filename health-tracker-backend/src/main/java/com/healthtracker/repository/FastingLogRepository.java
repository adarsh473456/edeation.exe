package com.healthtracker.repository;

import com.healthtracker.entity.FastingLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FastingLogRepository extends JpaRepository<FastingLog, Long> {
}
