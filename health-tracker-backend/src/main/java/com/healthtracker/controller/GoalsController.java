package com.healthtracker.controller;
import com.healthtracker.entity.Goals;
import com.healthtracker.repository.GoalsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = "http://localhost:5173")
public class GoalsController {
    @Autowired
    private GoalsRepository repository;
    @GetMapping
    public List<Goals> getAll() { return repository.findAll(); }
    @PostMapping
    public Goals save(@RequestBody Goals item) { return repository.save(item); }
}
