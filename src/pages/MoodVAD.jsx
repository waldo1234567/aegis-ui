import React from 'react';

// Assuming values range from 0.0 (low) to 1.0 (high) for simplicity
export default function MoodVAD({ valence = 0.8, arousal = 0.6, dominance = 0.4 }) {
  return (
    <div className="mt-auto pt-6 border-t border-white/10 px-2 flex flex-col gap-4">
      <span className="hidden lg:block text-[10px] text-slate-500 uppercase tracking-widest mb-1">
        Emotional State (VAD)
      </span>

      {/* Valence: Mood Polarity */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
          <span>Valence</span> 
          <span className="text-cyan-400">{(valence * 100).toFixed(0)}%</span>
        </div>
        <div className="h-1 bg-slate-800/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-linear-to-r from-purple-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${valence * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Arousal: Energy Level */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
          <span>Arousal</span> 
          <span className="text-emerald-400">{(arousal * 100).toFixed(0)}%</span>
        </div>
        <div className="h-1 bg-slate-800/50 rounded-full overflow-hidden">
           {/* Higher arousal makes the bar glow/pulse more */}
          <div 
            className={`h-full bg-emerald-400 transition-all duration-500 ${arousal > 0.5 ? 'animate-pulse' : ''}`}
            style={{ width: `${arousal * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Dominance: Control/Agency */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
          <span>Dominance</span> 
          <span className="text-amber-400">{(dominance * 100).toFixed(0)}%</span>
        </div>
        <div className="h-1 bg-slate-800/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-amber-400 transition-all duration-500 shadow-[0_0_8px_rgba(251,191,36,0.5)]"
            style={{ width: `${dominance * 100}%` }}
          ></div>
        </div>
      </div>

    </div>
  );
}