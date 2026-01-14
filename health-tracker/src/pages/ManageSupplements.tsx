import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import { Plus, Trash2, ChevronLeft, Pill } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function ManageSupplements() {
    const navigate = useNavigate();
    const supplements = useLiveQuery(() => db.supplements.toArray());

    const [name, setName] = useState('');
    const [dosage, setDosage] = useState('');

    const handleAdd = async () => {
        if (!name || !dosage) return;
        await db.supplements.add({
            name,
            defaultDosage: dosage,
        });
        setName('');
        setDosage('');
    };

    const handleDelete = async (id: number) => {
        await db.supplements.delete(id);
    };

    return (
        <div className="p-4 h-full flex flex-col">
            <header className="flex items-center gap-4 mb-6">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold">Your Stack</h1>
            </header>

            {/* Add New Form */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 mb-6">
                <h2 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Supplement
                </h2>
                <div className="flex gap-2 mb-2">
                    <input
                        type="text"
                        placeholder="Name (e.g. Creatine)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="text"
                        placeholder="Dose (e.g. 5g)"
                        value={dosage}
                        onChange={(e) => setDosage(e.target.value)}
                        className="w-24 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    onClick={handleAdd}
                    disabled={!name || !dosage}
                    className="w-full bg-blue-600 disabled:bg-slate-300 text-white py-2 rounded-lg text-sm font-medium"
                >
                    Add to Stack
                </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-3">
                {supplements?.map((supp) => (
                    <div key={supp.id} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
                                <Pill className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="font-medium">{supp.name}</div>
                                <div className="text-xs text-slate-500">{supp.defaultDosage}</div>
                            </div>
                        </div>
                        <button
                            onClick={() => handleDelete(supp.id!)}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                ))}
                {supplements?.length === 0 && (
                    <div className="text-center text-slate-500 mt-10">
                        No supplements added yet.
                    </div>
                )}
            </div>
        </div>
    );
}
