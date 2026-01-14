import { useState, useEffect } from 'react';
import { api } from '../api';
import { format, parseISO } from 'date-fns';
import { ChevronRight, Calendar, History, Activity as ActivityIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Meals() {
    const [historyItems, setHistoryItems] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadHistory = async () => {
            // This is a simplified fetch, ideally the backend provides aggregated history
            const allMeals = await api.getMeals(""); // Get all
            const grouped = allMeals.reduce((acc: any, meal: any) => {
                const date = meal.date;
                if (!acc[date]) {
                    acc[date] = { date, calories: 0, protein: 0, count: 0 };
                }
                acc[date].calories += meal.calories || 0;
                acc[date].protein += meal.protein || 0;
                acc[date].count += 1;
                return acc;
            }, {});

            const sorted = Object.values(grouped).sort((a: any, b: any) =>
                parseISO(b.date).getTime() - parseISO(a.date).getTime()
            );

            setHistoryItems(sorted);
            setIsLoading(false);
        };
        loadHistory();
    }, []);

    return (
        <div className="p-6 space-y-8 pb-32">
            <header className="pt-4">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-500/10 rounded-xl">
                        <History className="w-5 h-5 text-purple-400" />
                    </div>
                    <h1 className="text-3xl font-black italic uppercase text-gradient">History</h1>
                </div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-12">Track your transformation</p>
            </header>

            <div className="space-y-4">
                {historyItems.map((item) => (
                    <Link
                        to={`/?date=${item.date}`}
                        key={item.date}
                        className="glass-card p-6 rounded-[2rem] flex justify-between items-center group active:scale-[0.98] transition-all hover:bg-white/5"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="font-black italic uppercase text-white group-hover:text-purple-300 transition-colors">
                                    {format(parseISO(item.date), 'EEE, MMM d')}
                                </div>
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                    {item.count} LOG ENTRIES
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="text-right hidden sm:block">
                                <div className="text-xl font-black italic text-white">{Math.round(item.calories)} <span className="text-[10px] not-italic opacity-50">kcal</span></div>
                                <div className="text-[10px] font-black text-emerald-400 uppercase tracking-tighter">{item.protein}G PROTEIN</div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-purple-400 transition-colors" />
                        </div>
                    </Link>
                ))}

                {historyItems.length === 0 && !isLoading && (
                    <div className="text-center py-20 glass rounded-[2.5rem] border-dashed border-white/5">
                        <ActivityIcon className="w-12 h-12 text-slate-700 mx-auto mb-4 opacity-20" />
                        <div className="text-xs font-black uppercase tracking-widest text-slate-600">No data records found</div>
                    </div>
                )}
            </div>
        </div>
    );
}
