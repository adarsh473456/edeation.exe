import { Outlet } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Activity, Utensils, BarChart2, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

export function Layout() {
    return (
        <div className="min-h-screen bg-transparent flex flex-col items-center">
            {/* Main Content Area */}
            <main className="w-full max-w-lg flex-1 overflow-y-auto pb-28 min-h-screen">
                <Outlet />
            </main>

            {/* Floating Bottom Navigation */}
            <div className="fixed bottom-6 left-0 right-0 flex justify-center px-6 z-50 pointer-events-none">
                <nav className="nav-glass pointer-events-auto flex items-center gap-2 p-2 rounded-full border border-white/10 shadow-2xl backdrop-blur-2xl">
                    <NavItem to="/" icon={<Activity className="w-5 h-5" />} label="Daily" />
                    <NavItem to="/meals" icon={<Utensils className="w-5 h-5" />} label="Meals" />
                    <NavItem to="/insights" icon={<BarChart2 className="w-5 h-5" />} label="Stats" />
                    <NavItem to="/settings" icon={<Settings className="w-5 h-5" />} label="Setup" />
                </nav>
            </div>
        </div>
    );
}

function NavItem({ to, icon, label }: { to: string; icon: ReactNode; label: string }) {
    const location = useLocation();
    const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));

    return (
        <Link
            to={to}
            className={clsx(
                "group relative flex flex-col items-center justify-center w-16 h-16 rounded-full transition-all duration-300",
                isActive
                    ? "text-white bg-white/10"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
            )}
        >
            {isActive && (
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-500 rounded-full shadow-[0_0_10px_#a855f7]" />
            )}
            <div className={clsx("transition-transform duration-300", isActive && "scale-110")}>
                {icon}
            </div>
            <span className={clsx(
                "text-[10px] mt-1 font-semibold uppercase tracking-wider transition-all duration-300",
                isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
            )}>
                {label}
            </span>
        </Link>
    );
}
