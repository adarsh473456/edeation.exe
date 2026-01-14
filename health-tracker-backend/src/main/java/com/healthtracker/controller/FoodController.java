package com.healthtracker.controller;

import com.healthtracker.entity.FoodItem;
import com.healthtracker.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "http://localhost:5173")
public class FoodController {

    @Autowired
    private FoodRepository foodRepository;

    @GetMapping
    public List<FoodItem> getAllFoods() {
        return foodRepository.findAll();
    }

    @PostMapping
    public FoodItem createFood(@RequestBody FoodItem foodItem) {
        return foodRepository.save(foodItem);
    }
}
