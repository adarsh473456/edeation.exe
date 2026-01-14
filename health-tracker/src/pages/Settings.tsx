import { useState, useEffect } from 'react';
// import { useLiveQuery } from 'dexie-react-hooks';
// import { db, type Goals } from '../db';
import { api } from '../api';
import { ChevronLeft, Moon, Sun, Monitor, Palette } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Settings() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        calories: 2000,
        protein: 150,
        carbs: 200,
        fats: 70,
        fiber: 30,
        waterIntake: 2000,
        id: undefined as number | undefined
    });

    // Theme State
    const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() => {
        return (localStorage.getItem('theme') as any) || 'system';
    });

    // Calculator State
    const [calc, setCalc] = useState({
        age: 25,
        weight: 70,
        height: 170,
        gender: 'male' as 'male' | 'female',
        activity: 1.2
    });

    useEffect(() => {
        const loadGoals = async () => {
            const goals = await api.getGoals();
            if (goals) {
                setFormData({
                    calories: goals.calories || 2000,
                    protein: goals.protein || 150,
                    carbs: goals.carbs || 200,
                    fats: goals.fats || 70,
                    fiber: goals.fiber || 30,
                    waterIntake: goals.waterIntake || 2000,
                    id: goals.id
                });
            }
        };
        loadGoals();
    }, []);

    useEffect(() => {
        const root = window.document.documentElement;
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (theme === 'dark' || (theme === 'system' && systemDark)) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const calculateTDEE = () => {
        const weight = Number(calc.weight) || 0;
        const height = Number(calc.height) || 0;
        const age = Number(calc.age) || 0;
        const activity = Number(calc.activity) || 1.2;

        const bmr = calc.gender === 'male'
            ? (10 * weight) + (6.25 * height) - (5 * age) + 5
            : (10 * weight) + (6.25 * height) - (5 * age) - 161;

        return Math.round(bmr * activity);
    };

    const applyCalculatedGoals = () => {
        const tdee = calculateTDEE();
        const weight = Number(calc.weight) || 70;
        const proteinGrams = Math.round(weight * 2);
        const fatGrams = Math.round((tdee * 0.25) / 9);
        const carbGrams = Math.round((tdee - (proteinGrams * 4) - (fatGrams * 9)) / 4);

        setFormData({
            ...formData,
            calories: tdee,
            protein: proteinGrams,
            fats: fatGrams,
            carbs: carbGrams,
            fiber: Math.round(tdee / 1000 * 14),
            waterIntake: 2500 // Suggested water intake
        });
    };

    const handleSave = async () => {
        try {
            await api.saveGoals(formData);
            alert('Goals saved successfully!');
            navigate('/');
        } catch (e) {
            console.error(e);
            alert('Failed to save goals.');
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value === '' ? 0 : Number(value)
        }));
    };

    return (
        <div className="p-6 space-y-8 pb-32">
            <header className="flex items-center gap-4 pt-4">
                <button onClick={() => navigate(-1)} className="p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-3xl font-black italic uppercase text-gradient">Settings</h1>
            </header>

            {/* Appearance Section */}
            <div className="glass-card p-6 rounded-[2rem]">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-purple-400 mb-6 flex items-center gap-2">
                    <Palette className="w-4 h-4" /> Appearance
                </h2>
                <div className="grid grid-cols-3 gap-3">
                    <ThemeButton
                        active={theme === 'light'}
                        onClick={() => setTheme('light')}
                        icon={<Sun className="w-5 h-5" />}
                        label="Light"
                    />
                    <ThemeButton
                        active={theme === 'dark'}
                        onClick={() => setTheme('dark')}
                        icon={<Moon className="w-5 h-5" />}
                        label="Dark"
                    />
                    <ThemeButton
                        active={theme === 'system'}
                        onClick={() => setTheme('system')}
                        icon={<Monitor className="w-5 h-5" />}
                        label="Auto"
                    />
                </div>
            </div>

            {/* Daily Goals Section */}
            <div className="glass-card p-6 rounded-[2rem]">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-purple-400 mb-6">Daily Targets</h2>
                <div className="space-y-6">
                    <ModernInput
                        label="Calories"
                        value={formData.calories}
                        onChange={(v) => handleChange('calories', v)}
                        unit="kcal"
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <ModernInput
                            label="Protein"
                            value={formData.protein}
                            onChange={(v: string) => handleChange('protein', v)}
                            unit="g"
                        />
                        <ModernInput
                            label="Carbs"
                            value={formData.carbs}
                            onChange={(v: string) => handleChange('carbs', v)}
                            unit="g"
                        />
                    </div>
                    <ModernInput
                        label="Water Intake"
                        value={formData.waterIntake}
                        onChange={(v: string) => handleChange('waterIntake', v)}
                        unit="ml"
                    />
                    <button
                        onClick={handleSave}
                        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-4 rounded-2xl font-black uppercase tracking-widest text-white shadow-lg active:scale-95 transition-all"
                    >
                        Save Changes
                    </button>
                </div>
            </div>

            {/* Calculator Section */}
            <div className="glass-card p-6 rounded-[2rem]">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-purple-400 mb-6">TDEE Calculator</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block px-2">Gender</label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setCalc({ ...calc, gender: 'male' })}
                                className={`py-3 rounded-xl font-bold border transition-all ${calc.gender === 'male' ? 'bg-purple-500 border-purple-500 text-white' : 'bg-white/5 border-white/5 text-slate-400'}`}
                            >
                                Male
                            </button>
                            <button
                                onClick={() => setCalc({ ...calc, gender: 'female' })}
                                className={`py-3 rounded-xl font-bold border transition-all ${calc.gender === 'female' ? 'bg-purple-500 border-purple-500 text-white' : 'bg-white/5 border-white/5 text-slate-400'}`}
                            >
                                Female
                            </button>
                        </div>
                    </div>
                    <CalculatorInput label="Age" value={calc.age} onChange={(v: string) => setCalc({ ...calc, age: Number(v) })} />
                    <CalculatorInput label="Weight (kg)" value={calc.weight} onChange={(v: string) => setCalc({ ...calc, weight: Number(v) })} />
                    <div className="col-span-2">
                        <CalculatorInput label="Height (cm)" value={calc.height} onChange={(v: string) => setCalc({ ...calc, height: Number(v) })} />
                    </div>
                </div>
                <div className="mt-6 p-6 bg-white/5 rounded-2xl border border-white/5 text-center">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Estimated Maintenance</div>
                    <div className="text-4xl font-black italic text-gradient">{calculateTDEE()} <span className="text-sm not-italic opacity-50">kcal</span></div>
                    <button
                        onClick={applyCalculatedGoals}
                        className="mt-4 text-purple-400 font-bold uppercase text-xs hover:text-purple-300 transition-colors"
                    >
                        Apply to targets →
                    </button>
                </div>
            </div>
        </div>
    );
}

function ThemeButton({ active, onClick, icon, label }: any) {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all ${active ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-white/5 border-white/5 text-slate-500 hover:bg-white/10'}`}
        >
            {icon}
            <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
        </button>
    );
}

function ModernInput({ label, value, onChange, unit }: any) {
    return (
        <div className="relative">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block px-2">{label}</label>
            <div className="flex items-center">
                <input
                    type="number"
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 font-black text-xl outline-none focus:border-purple-500/50 transition-all"
                />
                <span className="absolute right-6 font-bold text-slate-600 uppercase text-xs">{unit}</span>
            </div>
        </div>
    );
}

function CalculatorInput({ label, value, onChange }: any) {
    return (
        <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block px-2">{label}</label>
            <input
                type="number"
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 font-bold outline-none focus:border-purple-500/50 transition-all"
            />
        </div>
    );
}
