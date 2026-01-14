interface WaterGlassProps {
    current: number;
    goal: number;
}

export function WaterGlass({ current, goal }: WaterGlassProps) {
    const percentage = Math.min((current / goal) * 100, 100);

    return (
        <div className="flex flex-col items-center gap-6">
            <div className="relative w-32 h-44 bg-white/5 border-2 border-white/10 rounded-b-3xl rounded-t-lg overflow-hidden glass-reflection shadow-2xl">
                {/* Floating Water Effect */}
                <div
                    className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-blue-600/80 to-blue-400/60 transition-all duration-1000 ease-in-out"
                    style={{ height: `${percentage}%` }}
                >
                    {/* Animated Wave */}
                    <div className="absolute top-0 left-0 w-[200%] h-8 bg-blue-300/30 -translate-y-full animate-wave opacity-50" />
                    <div className="absolute top-0 left-[-100%] w-[200%] h-8 bg-blue-200/20 -translate-y-full animate-wave-slow opacity-30" />

                    {/* Bubbles */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {[...Array(5)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute bottom-0 w-1 h-1 bg-white/40 rounded-full animate-bubble"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 2}s`,
                                    animationDuration: `${2 + Math.random() * 2}s`
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Glass Markings */}
                <div className="absolute inset-x-0 top-0 h-full flex flex-col justify-between py-4 pointer-events-none z-10">
                    {[75, 50, 25].map(mark => (
                        <div key={mark} className="flex items-center gap-2 px-2 opacity-20">
                            <div className="w-2 h-[1px] bg-white" />
                            <span className="text-[8px] font-bold text-white">{mark}%</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center space-y-1">
                <div className="text-3xl font-black italic text-blue-400">
                    {current} <span className="text-sm not-italic opacity-50">ml</span>
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                    Goal: {goal} ml
                </div>
            </div>
        </div>
    );
}
