package com.healthtracker.dto;

import lombok.Data;

@Data
public class FoodNutrientsDTO {
    private String name;
    private double calories;
    private double protein;
    private double carbs;
    private double fats;
    private double fiber;
    private double servingSize;
    private String servingUnit;
}
