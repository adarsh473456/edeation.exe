import { useState, useEffect } from 'react';
// import { useLiveQuery } from 'dexie-react-hooks';
// import { db } from '../db';
import { Timer, Play, Square, Clock, Zap } from 'lucide-react';
import { differenceInSeconds, format } from 'date-fns';

export function FastingTimer() {
    // For demo/prototype, keeping logic minimal or connecting to api later
    const [isActive, setIsActive] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const [startTime, setStartTime] = useState<Date | null>(null);
    const targetHours = 16;

    useEffect(() => {
        if (!isActive || !startTime) return;

        const interval = setInterval(() => {
            setElapsed(differenceInSeconds(new Date(), startTime));
        }, 1000);

        return () => clearInterval(interval);
    }, [isActive, startTime]);

    const startFast = () => {
        setStartTime(new Date());
        setIsActive(true);
    };

    const endFast = () => {
        setIsActive(false);
        setElapsed(0);
        setStartTime(null);
    };

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const progress = Math.min((elapsed / (targetHours * 3600)) * 100, 100);

    return (
        <div className="relative overflow-hidden group">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-white/50 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    Fasting
                </h2>
                {isActive && (
                    <div className="text-[10px] font-black text-white px-3 py-1 bg-yellow-400/20 rounded-full border border-yellow-400/20 uppercase tracking-widest">
                        GOAL: {targetHours}H
                    </div>
                )}
            </div>

            {isActive ? (
                <div className="flex flex-col items-center">
                    <div className="relative w-48 h-48 mb-6 flex items-center justify-center">
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                            <circle
                                cx="96" cy="96" r="88"
                                fill="none"
                                stroke="rgba(255,255,255,0.05)"
                                strokeWidth="6"
                            />
                            <circle
                                cx="96" cy="96" r="88"
                                fill="none"
                                stroke="url(#fastGradient)"
                                strokeWidth="10"
                                strokeDasharray={552}
                                strokeDashoffset={552 - (552 * progress) / 100}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-in-out"
                            />
                            <defs>
                                <linearGradient id="fastGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#eab308" />
                                    <stop offset="100%" stopColor="#f59e0b" />
                                </linearGradient>
                            </defs>
                        </svg>

                        <div className="text-center z-10">
                            <div className="text-4xl font-black text-white tracking-widest">
                                {formatTime(elapsed)}
                            </div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                                ELAPSED
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={endFast}
                        className="bg-white/5 hover:bg-red-500/20 text-red-400 border border-white/10 px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-xs transition-all active:scale-95 flex items-center gap-2"
                    >
                        <Square className="w-4 h-4 fill-current" /> Finish Fast
                    </button>
                </div>
            ) : (
                <div className="text-center py-6">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-500 border border-white/5 group-hover:scale-110 transition-transform duration-500">
                        <Clock className="w-10 h-10" />
                    </div>
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-8">
                        Start your focus period
                    </p>
                    <button
                        onClick={startFast}
                        className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 text-black px-8 py-4 rounded-[1.5rem] font-black uppercase tracking-widest text-sm shadow-[0_10px_30px_-5px_#f59e0b40] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                        <Play className="w-5 h-5 fill-current" /> Begin Fast
                    </button>
                </div>
            )}
        </div>
    );
}
