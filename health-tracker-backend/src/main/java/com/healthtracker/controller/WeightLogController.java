package com.healthtracker.controller;
import com.healthtracker.entity.WeightLog;
import com.healthtracker.repository.WeightLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/weight")
@CrossOrigin(origins = "http://localhost:5173")
public class WeightLogController {
    @Autowired
    private WeightLogRepository repository;
    @GetMapping
    public List<WeightLog> getAll() { return repository.findAll(); }
    @PostMapping
    public WeightLog save(@RequestBody WeightLog item) { return repository.save(item); }
}
