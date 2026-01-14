package com.healthtracker.controller;
import com.healthtracker.entity.UserProfile;
import com.healthtracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:5173")
public class UserProfileController {
    @Autowired
    private UserRepository repository;
    @GetMapping
    public List<UserProfile> getAll() { return repository.findAll(); }
    @PostMapping
    public UserProfile save(@RequestBody UserProfile item) { return repository.save(item); }
}
