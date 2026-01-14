const BASE_URL = 'http://localhost:8080/api';

export const api = {
    async getFoods() {
        const res = await fetch(`${BASE_URL}/foods`);
        return res.json();
    },
    async addFood(food: any) {
        const res = await fetch(`${BASE_URL}/foods`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(food)
        });
        return res.json();
    },
    async getMeals(date?: string) {
        const query = date ? `?date=${date}` : '';
        const res = await fetch(`${BASE_URL}/meals${query}`);
        return res.json();
    },
    async addMeal(meal: any) {
        const res = await fetch(`${BASE_URL}/meals`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(meal)
        });
        return res.json();
    },
    async getWeight(date: string) {
        const res = await fetch(`${BASE_URL}/weight?date=${date}`);
        return res.json();
    },
    async saveWeight(weightLog: any) {
        const res = await fetch(`${BASE_URL}/weight`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(weightLog)
        });
        return res.json();
    },
    async deleteMeal(id: number) {
        await fetch(`${BASE_URL}/meals/${id}`, { method: 'DELETE' });
    },
    async getGoals() {
        const res = await fetch(`${BASE_URL}/goals`);
        const data = await res.json();
        return data?.[0] || null;
    },
    async saveGoals(goals: any) {
        const res = await fetch(`${BASE_URL}/goals`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(goals)
        });
        return res.json();
    },
    async getWater(date: string) {
        const res = await fetch(`${BASE_URL}/water?date=${date}`);
        return res.json();
    },
    async addWater(waterLog: any) {
        const res = await fetch(`${BASE_URL}/water`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(waterLog)
        });
        return res.json();
    },
    async analyzeFood(description: string) {
        const res = await fetch(`${BASE_URL}/ai/analyze-food`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ description })
        });
        if (!res.ok) throw new Error('AI analysis failed');
        return res.json();
    }
};
