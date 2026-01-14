package com.healthtracker.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Data
public class MealEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDate date;
    private String mealType;
    private Long foodId;
    private Double quantity;
    private Integer calories;
    private Integer protein;
    private Integer carbs;
    private Integer fats;
    private Integer fiber;
    private String foodName;
}
