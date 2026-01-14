import { useState } from 'react';
import { api } from '../api';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, Save, Sparkles } from 'lucide-react';

export function CreateFood() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [formData, setFormData] = useState({
        name: searchParams.get('name') || '',
        calories: '',
        protein: '',
        carbs: '',
        fats: '',
        fiber: '',
        servingSize: '100',
        servingUnit: 'g'
    });

    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleAutofill = async () => {
        if (!formData.name) return;
        setIsAnalyzing(true);
        try {
            const data = await api.analyzeFood(formData.name);
            setFormData(prev => ({
                ...prev,
                calories: String(data.calories),
                protein: String(data.protein),
                carbs: String(data.carbs),
                fats: String(data.fats),
                fiber: String(data.fiber),
                servingSize: String(data.servingSize),
                servingUnit: data.servingUnit
            }));
        } catch (error: any) {
            console.error(error);
            alert(`Failed to analyze food: ${error.message || 'Unknown error'}`);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.calories) {
            alert('Please enter at least a name and calories.');
            return;
        }

        try {
            await api.addFood({
                name: formData.name,
                calories: Number(formData.calories),
                protein: Number(formData.protein) || 0,
                carbs: Number(formData.carbs) || 0,
                fats: Number(formData.fats) || 0,
                fiber: Number(formData.fiber) || 0,
                servingSize: Number(formData.servingSize),
                servingUnit: formData.servingUnit,
                isCustom: true
            });

            alert('Food created!');
            navigate(-1); // Go back to Add Food page
        } catch (error) {
            console.error('Failed to save food:', error);
            alert('Failed to save food. Please make sure the backend is running.');
        }
    };

    return (
        <div className="p-4 space-y-6">
            <header className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-bold">Create Food</h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
                    <div className="relative">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Food Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => handleChange('name', e.target.value)}
                            placeholder="e.g., Homemade Lentil Soup"
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="button"
                            onClick={handleAutofill}
                            disabled={isAnalyzing || !formData.name}
                            className="absolute right-2 top-2 p-2 rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors disabled:opacity-50"
                            title="Autofill with AI"
                        >
                            {isAnalyzing ? (
                                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <Sparkles className="w-5 h-5" />
                            )}
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Serving Size</label>
                            <input
                                type="number"
                                value={formData.servingSize}
                                onChange={e => handleChange('servingSize', e.target.value)}
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Unit</label>
                            <select
                                value={formData.servingUnit}
                                onChange={e => handleChange('servingUnit', e.target.value)}
                                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="g">grams (g)</option>
                                <option value="ml">milliliters (ml)</option>
                                <option value="slice">slice</option>
                                <option value="piece">piece</option>
                                <option value="cup">cup</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
                    <h2 className="font-semibold border-b border-slate-100 dark:border-slate-800 pb-2">Nutritional Values (per serving)</h2>

                    <div className="grid grid-cols-2 gap-4">
                        <InputGroup label="Calories" value={formData.calories} onChange={v => handleChange('calories', v)} unit="kcal" />
                        <InputGroup label="Protein" value={formData.protein} onChange={v => handleChange('protein', v)} unit="g" />
                        <InputGroup label="Carbs" value={formData.carbs} onChange={v => handleChange('carbs', v)} unit="g" />
                        <InputGroup label="Fats" value={formData.fats} onChange={v => handleChange('fats', v)} unit="g" />
                        <InputGroup label="Fiber" value={formData.fiber} onChange={v => handleChange('fiber', v)} unit="g" />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 active:scale-[0.98] transition-transform"
                >
                    <Save className="w-5 h-5" /> Save Food
                </button>
            </form>
        </div>
    );
}

function InputGroup({ label, value, onChange, unit }: { label: string, value: string, onChange: (val: string) => void, unit: string }) {
    return (
        <div>
            <label className="text-xs font-medium text-slate-500 uppercase mb-1 block">
                {label}
            </label>
            <div className="relative">
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                    {unit}
                </span>
            </div>
        </div>
    );
}
