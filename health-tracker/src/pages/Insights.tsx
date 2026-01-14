import { useState, useEffect } from 'react';
import { api } from '../api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, CartesianGrid } from 'recharts';
import { subDays, format } from 'date-fns';

export function Insights() {
    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        const loadStats = async () => {
            const last7Days = Array.from({ length: 7 }, (_, i) => {
                const d = subDays(new Date(), 6 - i);
                return format(d, 'yyyy-MM-dd');
            });

            const results = await Promise.all(last7Days.map(async (date) => {
                try {
                    const [meals, weightLogs] = await Promise.all([
                        api.getMeals(date),
                        api.getWeight(date)
                    ]);

                    const calories = meals?.reduce((sum: number, m: any) => sum + (m.calories || 0), 0) || 0;
                    const protein = meals?.reduce((sum: number, m: any) => sum + (m.protein || 0), 0) || 0;
                    const weight = weightLogs?.[0]?.weight || null;

                    return {
                        date: format(new Date(date), 'EEE'),
                        calories,
                        protein,
                        weight
                    };
                } catch (e) {
                    console.error(`Failed to load data for ${date}`, e);
                    return {
                        date: format(new Date(date), 'EEE'),
                        calories: 0,
                        protein: 0,
                        weight: null
                    };
                }
            }));
            setData(results);
        };
        loadStats();
    }, []);

    return (
        <div className="p-4 space-y-6 pb-24">
            <header>
                <h1 className="text-2xl font-bold">Insights</h1>
                <div className="text-sm text-slate-500">Last 7 Days</div>
            </header>

            {/* Weight Trend Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-semibold mb-6 dark:text-purple-400">Weight Trend</h2>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data.filter(d => d.weight !== null)}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 12 }}
                                dy={10}
                            />
                            <YAxis
                                hide
                                domain={['dataMin - 1', 'dataMax + 1']}
                            />
                            <Tooltip
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="bg-slate-900 text-white text-xs p-2 rounded-lg shadow-xl">
                                                {payload[0].value} kg
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="weight"
                                stroke="#10b981"
                                strokeWidth={3}
                                dot={{ fill: '#10b981', r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                {data.every(d => d.weight === null) && (
                    <div className="text-center text-slate-400 text-sm mt-4">
                        No weight data for the last 7 days.
                    </div>
                )}
            </div>

            {/* Calorie Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-semibold mb-6 dark:text-purple-400">Calorie Trend</h2>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 12 }}
                                dy={10}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="bg-slate-900 text-white text-xs p-2 rounded-lg shadow-xl">
                                                {payload[0].value} kcal
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="calories" radius={[4, 4, 4, 4]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.calories > 2000 ? '#ef4444' : '#3b82f6'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Protein Chart */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-semibold mb-6 dark:text-purple-400">Protein Intake</h2>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#94a3b8', fontSize: 12 }}
                                dy={10}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="bg-slate-900 text-white text-xs p-2 rounded-lg shadow-xl">
                                                {payload[0].value}g Protein
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="protein" fill="#10b981" radius={[4, 4, 4, 4]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
