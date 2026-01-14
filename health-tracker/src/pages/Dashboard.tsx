import { useEffect, useState } from 'react';
import { api } from '../api';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Droplets, Calendar, X, TrendingUp, Target, ChevronLeft, ChevronRight } from 'lucide-react';
import { FastingTimer } from '../components/FastingTimer';
import { WaterGlass } from '../components/WaterGlass';
// import clsx from 'clsx';
import { format, parseISO, addDays, subDays } from 'date-fns';

export function Dashboard() {
    const [searchParams, setSearchParams] = useSearchParams();
    const dateParam = searchParams.get('date');
    const [selectedDate, setSelectedDate] = useState(dateParam || new Date().toLocaleDateString('en-CA')); // YYYY-MM-DD
    const [dailyMeals, setDailyMeals] = useState<any[]>([]);
    const [weightLog, setWeightLog] = useState<any>(null);
    const [waterLogs, setWaterLogs] = useState<any[]>([]);
    const [goals, setGoals] = useState({
        calories: 2000,
        protein: 150,
        carbs: 200,
        fats: 70,
        waterIntake: 2000
    });

    const [isWeightModalOpen, setIsWeightModalOpen] = useState(false);
    const [weightInput, setWeightInput] = useState('');
    const [isWaterModalOpen, setIsWaterModalOpen] = useState(false);

    const fetchData = async () => {
        try {
            const [meals, weight, backendGoals, water] = await Promise.all([
                api.getMeals(selectedDate),
                api.getWeight(selectedDate),
                api.getGoals(),
                api.getWater(selectedDate)
            ]);
            setDailyMeals(meals || []);
            setWeightLog(weight?.[0] || null);
            if (backendGoals) {
                setGoals({
                    calories: backendGoals.calories || 2000,
                    protein: backendGoals.protein || 150,
                    carbs: backendGoals.carbs || 200,
                    fats: backendGoals.fats || 70,
                    waterIntake: backendGoals.waterIntake || 2000
                });
            }
            setWaterLogs(water || []);
        } catch (e) {
            console.error("Failed to fetch data", e);
        }
    };

    useEffect(() => {
        if (dateParam) {
            setSelectedDate(dateParam);
        }
    }, [dateParam]);

    useEffect(() => {
        fetchData();
    }, [selectedDate]);

    const handleSaveWeight = async () => {
        if (!weightInput) return;
        const weight = Number(weightInput);
        if (isNaN(weight)) return;

        await api.saveWeight({ date: selectedDate, weight });
        setIsWeightModalOpen(false);
        setWeightInput('');
        await fetchData();
    };

    const handleAddWater = async (amount: number) => {
        await api.addWater({ date: selectedDate, amount });
        setIsWaterModalOpen(false);
        await fetchData();
    };

    const totals = dailyMeals?.reduce(
        (acc, meal) => ({
            calories: acc.calories + (meal.calories || 0),
            protein: acc.protein + (meal.protein || 0),
            carbs: acc.carbs + (meal.carbs || 0),
            fats: acc.fats + (meal.fats || 0),
        }),
        { calories: 0, protein: 0, carbs: 0, fats: 0 }
    ) || { calories: 0, protein: 0, carbs: 0, fats: 0 };

    const totalWater = waterLogs.reduce((acc, log) => acc + log.amount, 0);

    const calProgress = Math.min((totals.calories / goals.calories) * 100, 100);

    return (
        <div className="min-h-screen bg-stats-gradient pb-24">
            <div className="p-6 space-y-8">
                {/* Header section with Custom Date Picker */}
                <header className="flex flex-col gap-6 pt-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-4xl font-black text-gradient uppercase tracking-tighter italic">Stats</h1>
                        <div className="bg-white/5 p-2 rounded-2xl border border-white/5 flex items-center gap-4">
                            <button
                                onClick={() => setSelectedDate(subDays(parseISO(selectedDate), 1).toLocaleDateString('en-CA'))}
                                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <div className="relative group flex items-center gap-2 px-2 cursor-pointer">
                                <Calendar className="w-4 h-4 text-purple-400" />
                                <span className="text-sm font-bold uppercase tracking-widest">
                                    {format(parseISO(selectedDate), 'MMM d, yyyy')}
                                </span>
                                <input
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                            </div>
                            <button
                                onClick={() => setSelectedDate(addDays(parseISO(selectedDate), 1).toLocaleDateString('en-CA'))}
                                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main Progress Ring / Card */}
                <div className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Target className="w-32 h-32" />
                    </div>

                    <div className="flex justify-between items-end relative z-10">
                        <div className="space-y-1">
                            <div className="text-slate-400 text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                                Calories
                            </div>
                            <div className="text-5xl font-black flex items-baseline gap-2">
                                {Math.round(totals.calories)}
                                <span className="text-lg font-bold text-slate-500 lowercase italic">/ {goals.calories}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Weight</div>
                            <div className="text-2xl font-black text-white px-4 py-2 bg-white/5 rounded-2xl border border-white/5">
                                {weightLog ? `${weightLog.weight}` : '--'}<span className="text-sm font-normal text-slate-500 ml-1">kg</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 h-4 bg-white/5 rounded-full overflow-hidden border border-white/5 p-[2px] progress-shine">
                        <div
                            className="h-full bg-gradient-to-r from-purple-600 via-indigo-500 to-blue-400 rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                            style={{ width: `${calProgress}%` }}
                        ></div>
                    </div>

                    <div className="grid grid-cols-3 gap-6 mt-8">
                        <MacroWidget label="Protein" current={totals.protein} goal={goals.protein} color="#10b981" />
                        <MacroWidget label="Carbs" current={totals.carbs} goal={goals.carbs} color="#f59e0b" />
                        <MacroWidget label="Fats" current={totals.fats} goal={goals.fats} color="#ef4444" />
                    </div>
                </div>

                {/* Water Tracker Section */}
                <div className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden flex items-center justify-between">
                    <div className="space-y-4">
                        <h2 className="text-xl font-black uppercase tracking-tight text-white/50 italic">Hydration</h2>
                        <button
                            onClick={() => setIsWaterModalOpen(true)}
                            className="flex items-center gap-3 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 px-6 py-4 rounded-2xl border border-blue-500/20 transition-all active:scale-95"
                        >
                            <Droplets className="w-6 h-6" />
                            <span className="font-black uppercase tracking-widest text-xs">Add Water</span>
                        </button>
                    </div>
                    <WaterGlass current={totalWater} goal={goals.waterIntake} />
                </div>

                {/* Quick Actions - Floating Action Buttons Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <Link to={`/add-food?date=${selectedDate}`} className="relative group overflow-hidden bg-purple-600/20 hover:bg-purple-600/30 p-6 rounded-3xl border border-purple-500/20 transition-all active:scale-95 flex flex-col items-center gap-3 text-center">
                        <div className="bg-purple-500 p-3 rounded-xl shadow-lg shadow-purple-900/40 group-hover:rotate-12 transition-transform">
                            <Plus className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-purple-300">Log Meal</span>
                    </Link>
                    <button
                        onClick={() => {
                            setWeightInput(weightLog?.weight.toString() || '');
                            setIsWeightModalOpen(true);
                        }}
                        className="relative group overflow-hidden bg-emerald-600/20 hover:bg-emerald-600/30 p-6 rounded-3xl border border-emerald-500/20 transition-all active:scale-95 flex flex-col items-center gap-3 text-center"
                    >
                        <div className="bg-emerald-500 p-3 rounded-xl shadow-lg shadow-emerald-900/40 group-hover:rotate-12 transition-transform">
                            <TrendingUp className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-emerald-300">Log Weight</span>
                    </button>
                </div>

                {/* Meals Section with modern list style */}
                <div className="space-y-4 pb-4">
                    <div className="flex justify-between items-center px-2">
                        <h2 className="text-xl font-black uppercase tracking-tight text-white/50 italic">Timeline</h2>
                        <div className="w-full h-[1px] bg-white/5 mx-4" />
                    </div>

                    <div className="space-y-6">
                        {[
                            { id: 'breakfast', label: 'Breakfast', color: 'text-orange-400', border: 'from-orange-500/50', dot: 'bg-orange-500', shadow: 'shadow-[0_0_10px_#f97316]' },
                            { id: 'morning_snack', label: 'Morning Snack', color: 'text-lime-400', border: 'from-lime-500/50', dot: 'bg-lime-500', shadow: 'shadow-[0_0_10px_#84cc16]' },
                            { id: 'lunch', label: 'Lunch', color: 'text-amber-400', border: 'from-amber-500/50', dot: 'bg-amber-500', shadow: 'shadow-[0_0_10px_#f59e0b]' },
                            { id: 'evening_snack', label: 'Evening Snack', color: 'text-teal-400', border: 'from-teal-500/50', dot: 'bg-teal-500', shadow: 'shadow-[0_0_10px_#14b8a6]' },
                            { id: 'dinner', label: 'Dinner', color: 'text-indigo-400', border: 'from-indigo-500/50', dot: 'bg-indigo-500', shadow: 'shadow-[0_0_10px_#6366f1]' }
                        ].map((section) => {
                            const mealsInBucket = dailyMeals?.filter(m => m.mealType === section.id);
                            const sectionCalories = mealsInBucket?.reduce((acc, m) => acc + (m.calories || 0), 0) || 0;

                            return (
                                <div key={section.id} className={`relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-gradient-to-b ${section.border} before:to-transparent`}>
                                    <div className={`absolute left-[-4px] top-2 w-2 h-2 rounded-full ${section.dot} ${section.shadow}`} />
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="flex items-center gap-3">
                                            <h3 className={`font-bold uppercase tracking-widest text-xs ${section.color}`}>
                                                {section.label}
                                            </h3>
                                            {sectionCalories > 0 && (
                                                <div className="text-[10px] font-black bg-white/5 px-2 py-1 rounded-md text-slate-400 border border-white/5">
                                                    {sectionCalories} kcal
                                                </div>
                                            )}
                                        </div>
                                        <Link to={`/add-food?meal=${section.id}&date=${selectedDate}`} className="text-blue-400 text-[10px] font-black border border-blue-400/20 px-2 py-1 rounded-md bg-blue-400/5 hover:bg-blue-400/10 transition-colors">
                                            + ADD
                                        </Link>
                                    </div>
                                    <div className="space-y-3">
                                        {mealsInBucket?.length ? (
                                            mealsInBucket.map(meal => (
                                                <div key={meal.id} className="glass rounded-3xl p-4 flex justify-between items-center group active:scale-[0.98] transition-transform">
                                                    <div className="space-y-1">
                                                        <div className="font-bold text-white group-hover:text-purple-300 transition-colors uppercase italic tracking-tight">{meal.foodName}</div>
                                                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{meal.quantity}g</div>
                                                    </div>
                                                    <div className="text-right flex items-center gap-4">
                                                        <div className="space-y-1">
                                                            <div className="text-sm font-black text-white">{meal.calories} <span className="text-[10px] font-normal text-slate-500">kcal</span></div>
                                                            <div className="text-[10px] text-slate-500 font-bold tracking-tighter opacity-70">
                                                                {meal.protein}P • {meal.carbs}C • {meal.fats}F
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={async () => {
                                                                if (confirm('Remove this entry?')) {
                                                                    await api.deleteMeal(meal.id!);
                                                                    await fetchData();
                                                                }
                                                            }}
                                                            className="p-2 rounded-xl bg-red-500/10 text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500 hover:text-white"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="py-4 border border-dashed border-white/5 rounded-2xl flex items-center justify-center">
                                                <Link to={`/add-food?meal=${section.id}&date=${selectedDate}`} className="text-[10px] font-bold text-slate-600 hover:text-slate-400 uppercase tracking-widest transition-colors">
                                                    No entries yet
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Fasting Timer with upgrade */}
                <div className="glass-card rounded-[2.5rem] p-6">
                    <FastingTimer />
                </div>
            </div>

            {/* Water Modal */}
            {isWaterModalOpen && (
                <div className="fixed inset-0 bg-black/80 flex items-end sm:items-center justify-center p-4 z-[100] backdrop-blur-md">
                    <div className="bg-slate-900/90 border border-white/10 rounded-[2.5rem] p-8 w-full max-w-sm shadow-2xl animate-in slide-in-from-bottom duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-black italic uppercase text-blue-400">Log Water</h2>
                            <button onClick={() => setIsWaterModalOpen(false)} className="p-2 rounded-xl hover:bg-white/5"><X /></button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[100, 250, 500, 1000].map(amount => (
                                <button
                                    key={amount}
                                    onClick={() => handleAddWater(amount)}
                                    className="bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-500/50 py-6 rounded-2xl flex flex-col items-center gap-2 transition-all active:scale-95 group"
                                >
                                    <Droplets className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                                    <span className="font-black text-xl">{amount}<span className="text-[10px] opacity-50 ml-1">ml</span></span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Weight Modal */}
            {isWeightModalOpen && (
                <div className="fixed inset-0 bg-black/80 flex items-end sm:items-center justify-center p-4 z-[100] backdrop-blur-md">
                    <div className="bg-slate-900/90 border border-white/10 rounded-[2.5rem] p-8 w-full max-w-sm shadow-2xl animate-in slide-in-from-bottom duration-300">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-black italic uppercase text-gradient">Log Weight</h2>
                            <button onClick={() => setIsWeightModalOpen(false)} className="p-2 rounded-xl hover:bg-white/5"><X /></button>
                        </div>
                        <div className="space-y-6">
                            <div className="relative">
                                <label className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em] mb-2 block px-2">Weight (kg)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    autoFocus
                                    value={weightInput}
                                    onChange={(e) => setWeightInput(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-purple-500 font-black text-2xl text-center"
                                    placeholder="00.0"
                                />
                            </div>
                            <button
                                onClick={handleSaveWeight}
                                className="w-full py-4 rounded-[1.5rem] font-black uppercase tracking-widest bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-purple-900/20"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
function MacroWidget({ label, current, goal, color }: { label: string, current: number, goal: number, color: string }) {
    const percentage = Math.min((current / goal) * 100, 100);
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-baseline text-[10px] font-black uppercase tracking-wider opacity-60">
                <span>{label}</span>
                <span className="text-white opacity-100">{Math.round(current)}<span className="opacity-50">g</span></span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden p-[1px]">
                <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                        width: `${percentage}%`,
                        backgroundColor: color,
                        boxShadow: `0 0 10px ${color}80`
                    }}
                />
            </div>
        </div>
    );
}
