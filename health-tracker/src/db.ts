import Dexie, { type Table } from 'dexie';

export interface UserProfile {
    id?: number;
    name: string;
    height: number; // cm
    weight: number; // kg
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
    gender: 'male' | 'female';
    age: number;
}

export interface Goals {
    id?: number;
    calories: number;
    protein: number; // g
    carbs: number; // g
    fats: number; // g
    fiber: number; // g
}

export interface FoodItem {
    id?: number;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    fiber: number;
    servingSize: number; // value
    servingUnit: string; // e.g., 'g', 'ml', 'slice'
    isCustom?: boolean;
}

export interface MealEntry {
    id?: number;
    date: string; // YYYY-MM-DD
    mealType: 'breakfast' | 'morning_snack' | 'lunch' | 'evening_snack' | 'dinner';
    foodId: number;
    quantity: number; // multiplier of servingSize or absolute grams? Let's say absolute quantity in 'servingUnit' units if possible, or just a multiplier. 
    // To keep it simple: quantity is the amount in grams/ml/units.
    // We will store the snapshot of macros calculated at that time? Or reference food?
    // Reference food is better for database size, but if food changes...
    // Let's store calculated macros for history preservation.
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    fiber: number;
    foodName: string; // snapshot
}

export interface Supplement {
    id?: number;
    name: string;
    defaultDosage: string; // e.g. "1 scoop"
}

export interface SupplementLog {
    id?: number;
    date: string; // YYYY-MM-DD
    supplementId: number;
    taken: boolean;
    time?: string;
}

export interface FastingLog {
    id?: number;
    startTime: string; // ISO
    endTime?: string; // ISO
    targetHours: number;
    status: 'active' | 'completed';
}

export interface WeightLog {
    id?: number;
    date: string; // YYYY-MM-DD
    weight: number; // kg
}

export class HealthDatabase extends Dexie {
    users!: Table<UserProfile>;
    goals!: Table<Goals>;
    foods!: Table<FoodItem>;
    meals!: Table<MealEntry>;
    supplements!: Table<Supplement>;
    supplementLogs!: Table<SupplementLog>;
    fastingLogs!: Table<FastingLog>;
    weightLogs!: Table<WeightLog>;

    constructor() {
        super('HealthTrackerDB');
        this.version(1).stores({
            users: '++id',
            goals: '++id',
            foods: '++id, name',
            meals: '++id, date, mealType',
            supplements: '++id',
            supplementLogs: '++id, date, supplementId'
        });

        this.version(2).stores({
            fastingLogs: '++id, status'
        });

        this.version(3).stores({
            weightLogs: '++id, date'
        });
    }
}

export const db = new HealthDatabase();
