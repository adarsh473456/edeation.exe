package com.healthtracker.controller;

import com.healthtracker.entity.MealEntry;
import com.healthtracker.repository.MealRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/meals")
@CrossOrigin(origins = "http://localhost:5173")
public class MealController {

    @Autowired
    private MealRepository repository;

    @GetMapping
    public List<MealEntry> getMeals(@RequestParam(required = false) String date) {
        if (date != null) {
            LocalDate localDate = LocalDate.parse(date);
            return repository.findAll().stream()
                    .filter(m -> m.getDate().equals(localDate))
                    .collect(Collectors.toList());
        }
        return repository.findAll();
    }

    @PostMapping
    public MealEntry addMeal(@RequestBody MealEntry meal) {
        return repository.save(meal);
    }

    @DeleteMapping("/{id}")
    public void deleteMeal(@PathVariable Long id) {
        repository.deleteById(id);
    }
}
