import { db, type FoodItem } from './db';

const initialFoods: FoodItem[] = [
    { name: "White Rice (Cooked)", servingSize: 100, servingUnit: "g", calories: 130, protein: 2.7, carbs: 28, fats: 0.3, fiber: 0.4 },
    { name: "Chapati (Medium)", servingSize: 1, servingUnit: "pc", calories: 104, protein: 3, carbs: 17, fats: 3, fiber: 2 },
    { name: "Dal Fry (Yellow)", servingSize: 1, servingUnit: "bowl", calories: 150, protein: 7, carbs: 18, fats: 6, fiber: 4 },
    { name: "Curd (Yogurt)", servingSize: 100, servingUnit: "g", calories: 60, protein: 3.5, carbs: 4.7, fats: 3.3, fiber: 0 },
    { name: "Chicken Breast (Cooked)", servingSize: 100, servingUnit: "g", calories: 165, protein: 31, carbs: 0, fats: 3.6, fiber: 0 },
    { name: "Egg (Boiled)", servingSize: 1, servingUnit: "pc", calories: 78, protein: 6, carbs: 0.6, fats: 5, fiber: 0 },
    { name: "Oats (Raw)", servingSize: 40, servingUnit: "g", calories: 150, protein: 5, carbs: 27, fats: 3, fiber: 4 },
    { name: "Paneer (Raw)", servingSize: 100, servingUnit: "g", calories: 265, protein: 18, carbs: 1.2, fats: 20, fiber: 0 },
    { name: "Banana", servingSize: 1, servingUnit: "medium", calories: 105, protein: 1.3, carbs: 27, fats: 0.3, fiber: 3.1 },
    { name: "Apple", servingSize: 1, servingUnit: "medium", calories: 95, protein: 0.5, carbs: 25, fats: 0.3, fiber: 4.4 },
    { name: "Milk (Whole)", servingSize: 250, servingUnit: "ml", calories: 150, protein: 8, carbs: 12, fats: 8, fiber: 0 },
    { name: "Almonds", servingSize: 10, servingUnit: "pcs", calories: 70, protein: 2.5, carbs: 2.5, fats: 6, fiber: 1.5 },
];

export async function seedDatabase() {
    const existingCount = await db.foods.count();
    if (existingCount === 0) {
        await db.foods.bulkAdd(initialFoods);
        console.log("Database seeded with initial foods");
    } else {
        // Optional: Check if any initial foods are missing and add them?
        // For now, just avoid re-seeding if anything exists.
    }
}
