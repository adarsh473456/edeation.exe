import { useState, useEffect } from 'react';
import { api } from '../api';
import { Search, Plus, X, ArrowLeft, Sparkles, Droplets, ChevronDown } from 'lucide-react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

export function AddFood() {
    const [searchParams] = useSearchParams();
    const initialMeal = searchParams.get('meal') || 'breakfast';
    const dateParam = searchParams.get('date');

    const [mealType, setMealType] = useState(initialMeal);
    const [query, setQuery] = useState('');
    const [selectedFood, setSelectedFood] = useState<any | null>(null);
    const [quantity, setQuantity] = useState<number>(1);
    const [date, setDate] = useState(dateParam || new Date().toISOString().split('T')[0]);
    const [foods, setFoods] = useState<any[]>([]);
    const [waterIntake, setWaterIntake] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const loadFoods = async () => {
            const all = await api.getFoods();
            if (!query) {
                setFoods(all.slice(0, 20));
            } else {
                setFoods(all.filter((f: any) => f.name.toLowerCase().includes(query.toLowerCase())).slice(0, 20));
            }
        };
        loadFoods();
    }, [query]);

    useEffect(() => {
        const loadWater = async () => {
            try {
                const logs = await api.getWater(date);
                const total = logs.reduce((acc: number, log: any) => acc + log.amount, 0);
                setWaterIntake(total);
            } catch (e) {
                console.error("Failed to load water", e);
            }
        };
        loadWater();
    }, [date]);

    const handleAddFood = async () => {
        if (!selectedFood) return;
        const finalRatio = quantity / selectedFood.servingSize;

        await api.addMeal({
            date: date,
            mealType: mealType,
            foodId: selectedFood.id,
            quantity: quantity,
            foodName: selectedFood.name,
            calories: Math.round(selectedFood.calories * finalRatio),
            protein: Number((selectedFood.protein * finalRatio).toFixed(1)),
            carbs: Number((selectedFood.carbs * finalRatio).toFixed(1)),
            fats: Number((selectedFood.fats * finalRatio).toFixed(1)),
            fiber: Number((selectedFood.fiber * finalRatio).toFixed(1)),
        });

        navigate('/');
    };

    return (
        <div className="p-6 h-full flex flex-col space-y-6 pb-24">
            <header className="flex flex-col gap-6 pt-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={() => navigate(-1)} className="p-3 bg-white/5 rounded-2xl border border-white/5">
                            <ArrowLeft className="w-6 h-6" />
                        </button>
                        <div>
                            <h1 className="text-3xl font-black italic uppercase text-gradient">Add Fuel</h1>
                            <div className="relative">
                                <select
                                    value={mealType}
                                    onChange={(e) => setMealType(e.target.value)}
                                    className="appearance-none bg-transparent text-[10px] font-black uppercase tracking-widest text-purple-400 outline-none cursor-pointer pr-6 py-1"
                                >
                                    <option value="breakfast" className="bg-slate-900 text-white">Breakfast</option>
                                    <option value="morning_snack" className="bg-slate-900 text-white">Morning Snack</option>
                                    <option value="lunch" className="bg-slate-900 text-white">Lunch</option>
                                    <option value="evening_snack" className="bg-slate-900 text-white">Evening Snack</option>
                                    <option value="dinner" className="bg-slate-900 text-white">Dinner</option>
                                </select>
                                <ChevronDown className="w-3 h-3 text-purple-400 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 bg-blue-500/10 px-4 py-2 rounded-2xl border border-blue-500/20">
                        <Droplets className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-black text-blue-300">{waterIntake} <span className="text-[10px] opacity-70">ml</span></span>
                    </div>
                </div>

                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="bg-transparent text-sm font-bold outline-none flex-1"
                    />
                </div>
            </header>

            {/* Search Bar */}
            <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-purple-400 transition-colors" />
                <input
                    type="text"
                    placeholder="Search high-protein foods..."
                    className="w-full bg-white/5 border border-white/5 pl-12 pr-4 py-4 rounded-2xl outline-none focus:border-purple-500/50 font-medium transition-all"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                />
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto">
                {!selectedFood ? (
                    <div className="space-y-4">
                        {foods?.map((food) => (
                            <div
                                key={food.id}
                                onClick={() => {
                                    setSelectedFood(food);
                                    setQuantity(food.servingSize);
                                }}
                                className="glass rounded-3xl p-5 flex justify-between items-center active:scale-[0.98] transition-transform cursor-pointer group hover:bg-white/5"
                            >
                                <div className="space-y-1">
                                    <div className="font-bold text-white group-hover:text-purple-300 transition-colors italic uppercase tracking-tight">
                                        {food.name}
                                    </div>
                                    <div className="text-[10px] text-slate-500 font-black uppercase tracking-[0.1em]">
                                        {food.calories} kcal / {food.servingSize}{food.servingUnit}
                                    </div>
                                </div>
                                <div className="p-2 border border-white/5 rounded-xl group-hover:bg-purple-500 transition-all group-hover:border-purple-500">
                                    <Plus className="w-5 h-5 text-white" />
                                </div>
                            </div>
                        ))}

                        <div className="pt-4">
                            <Link
                                to={`/create-food?name=${query}`}
                                className="w-full flex items-center justify-between p-6 bg-white/5 border-2 border-dashed border-white/10 rounded-3xl hover:bg-white/10 transition-all group"
                            >
                                <div className="space-y-1 text-left">
                                    <div className="font-black italic uppercase tracking-tighter text-purple-400 group-hover:text-purple-300 transition-colors">Can't find it?</div>
                                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Create a custom food entry</div>
                                </div>
                                <div className="bg-purple-500/20 p-2 rounded-xl text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                                    <Plus className="w-5 h-5" />
                                </div>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="animate-in slide-in-from-right duration-300">
                        <div className="glass-card p-8 rounded-[2.5rem] mb-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white mb-1">{selectedFood.name}</h2>
                                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                        <Sparkles className="w-3 h-3 text-yellow-400" />
                                        Nutrient Density Check
                                    </div>
                                </div>
                                <button onClick={() => setSelectedFood(null)} className="p-2 bg-white/5 rounded-full"><X className="w-4 h-4" /></button>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                    <div className="text-[10px] font-black text-slate-500 uppercase mb-1">Total Calories</div>
                                    <div className="text-2xl font-black italic">{Math.round(selectedFood.calories * (quantity / selectedFood.servingSize))} <span className="text-[10px] opacity-50 not-italic">kcal</span></div>
                                </div>
                                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-emerald-400">
                                    <div className="text-[10px] font-black text-slate-500 uppercase mb-1">Proteins</div>
                                    <div className="text-2xl font-black italic">{((selectedFood.protein * quantity) / selectedFood.servingSize).toFixed(1)} <span className="text-[10px] opacity-70 not-italic">g</span></div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-purple-400 uppercase tracking-widest px-2 block">Serving Quantity ({selectedFood.servingUnit})</label>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                    className="w-full text-5xl font-black bg-transparent border-b-4 border-white/5 py-4 outline-none focus:border-purple-500 transition-all text-center italic"
                                />
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2 block mb-4">Add to Meal</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['breakfast', 'morning_snack', 'lunch', 'evening_snack', 'dinner'].map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => setMealType(type)}
                                            className={`p-4 rounded-2xl border-2 transition-all font-bold uppercase tracking-wider text-[10px] ${mealType === type
                                                    ? 'bg-purple-500 border-purple-500 text-white shadow-lg shadow-purple-500/25'
                                                    : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'
                                                }`}
                                        >
                                            {type.replace('_', ' ')}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleAddFood}
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-[0_10px_40px_-10px_rgba(168,85,247,0.5)] active:scale-95 transition-all"
                        >
                            Log Entry
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
