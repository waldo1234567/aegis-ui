import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import MoodVAD from '../pages/MoodVAD';

export default function Layout() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path
        ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/50"
        : "text-slate-500 hover:bg-white/5 hover:text-slate-300 border-transparent";

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-slate-300 font-sans flex overflow-hidden">

            {/* Persistent Sidebar Navigation */}
            <nav className="w-20 lg:w-64 flex flex-col bg-white/5 backdrop-blur-xl border-r border-white/10 p-4 transition-all duration-300">

                {/* Identity / Status */}
                <div className="flex items-center gap-3 mb-12 px-2">
                    <div className="w-3 h-3 shrink-0 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.6)] animate-pulse"></div>
                    <span className="hidden lg:block text-sm tracking-widest text-cyan-400 font-medium uppercase truncate">
                        Neuro-Jarvis // Online
                    </span>
                </div>

                {/* Navigation Links */}
                <div className="flex flex-col gap-2">
                    <Link to="/" className={`flex items-center gap-3 px-3 py-3 rounded-lg border transition-all ${isActive('/')}`}>
                        <span className="text-xl">💬</span>
                        <span className="hidden lg:block text-sm font-medium tracking-wide">Dialogue</span>
                    </Link>

                    <Link to="/memory" className={`flex items-center gap-3 px-3 py-3 rounded-lg border transition-all ${isActive('/memory')}`}>
                        <span className="text-xl">🕸️</span>
                        <span className="hidden lg:block text-sm font-medium tracking-wide">Memory Graph</span>
                    </Link>

                    <Link to="/diagnostics" className={`flex items-center gap-3 px-3 py-3 rounded-lg border transition-all ${isActive('/diagnostics')}`}>
                        <span className="text-xl">⚙️</span>
                        <span className="hidden lg:block text-sm font-medium tracking-wide">Diagnostics</span>
                    </Link>
                </div>

                {/* Psychological VAD - Pinned to bottom */}
                <div className="mt-auto hidden lg:block">
                    {/* You can pass dynamic state variables here later */}
                    <MoodVAD valence={0.75} arousal={0.4} dominance={0.6} />
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="flex-1 p-6 h-screen overflow-hidden flex flex-col">
                <Outlet />
            </main>

        </div>
    )
}