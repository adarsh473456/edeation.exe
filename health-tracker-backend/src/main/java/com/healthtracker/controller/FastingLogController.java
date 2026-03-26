package com.healthtracker.controller;
import com.healthtracker.entity.FastingLog;
import com.healthtracker.repository.FastingLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/fasting")
@CrossOrigin(origins = "http://localhost:5173")
public class FastingLogController {
    @Autowired
    private FastingLogRepository repository;
    @GetMapping
    public List<FastingLog> getAll() { return repository.findAll(); }
    @PostMapping
    public FastingLog save(@RequestBody FastingLog item) { return repository.save(item); }
}
