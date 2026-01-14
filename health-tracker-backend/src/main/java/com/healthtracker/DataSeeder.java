package com.healthtracker;

import com.healthtracker.entity.FoodItem;
import com.healthtracker.repository.FoodRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner initDatabase(FoodRepository foodRepository) {
        return args -> {
            if (foodRepository.count() == 0) {
                FoodItem rice = new FoodItem();
                rice.setName("White Rice (Cooked)");
                rice.setServingSize(100.0);
                rice.setServingUnit("g");
                rice.setCalories(130);
                rice.setProtein(3);
                rice.setCarbs(28);
                rice.setFats(0);
                rice.setFiber(0);
                FoodItem chapati = new FoodItem();
                chapati.setName("Chapati (Medium)");
                chapati.setServingSize(1.0);
                chapati.setServingUnit("pc");
                chapati.setCalories(104);
                chapati.setProtein(3);
                chapati.setCarbs(17);
                chapati.setFats(3);
                chapati.setFiber(2);
                FoodItem chicken = new FoodItem();
                chicken.setName("Chicken Breast (Cooked)");
                chicken.setServingSize(100.0);
                chicken.setServingUnit("g");
                chicken.setCalories(165);
                chicken.setProtein(31);
                chicken.setCarbs(0);
                chicken.setFats(4);
                chicken.setFiber(0);

                foodRepository.saveAll(Arrays.asList(rice, chapati, chicken));
                System.out.println("Database seeded with initial foods");
            }
        };
    }
}
