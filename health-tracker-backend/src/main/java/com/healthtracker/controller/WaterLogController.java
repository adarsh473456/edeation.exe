package com.healthtracker.controller;

import com.healthtracker.entity.WaterLog;
import com.healthtracker.repository.WaterLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/water")
@CrossOrigin(origins = "http://localhost:5173")
public class WaterLogController {
    @Autowired
    private WaterLogRepository repository;

    @GetMapping
    public List<WaterLog> getByDate(@RequestParam String date) {
        return repository.findByDate(date);
    }

    @PostMapping
    public WaterLog save(@RequestBody WaterLog log) {
        WaterLog saved = repository.save(log);
        if (saved == null)
            throw new RuntimeException("Failed to save water log");
        return saved;
    }
}
