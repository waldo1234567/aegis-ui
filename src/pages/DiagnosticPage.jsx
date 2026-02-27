import React, { useState, useRef, useEffect } from 'react';

export default function DiagnosticsPage() {
  const [logs, setLogs] = useState([
    { id: 1, type: 'system', time: '10:41:00', message: 'Core system initialized. VAD module listening.' },
    { id: 2, type: 'memory', time: '10:41:05', message: 'Loaded 4,096 tokens into active context window.' },
    { id: 3, type: 'trigger', time: '10:42:10', message: 'VAD spike detected. Audio buffer captured (1.2s).' },
    { id: 4, type: 'thought', time: '10:42:11', message: 'Parsing intent: User requesting X API proxy rotation.' },
    { id: 5, type: 'network', time: '10:42:12', message: 'Executing POST /api/v1/twscrape/refresh-token' },
    { id: 6, type: 'warning', time: '10:42:13', message: 'Rate limit approaching on Node 3. Shifting to Node 4.' },
    { id: 7, type: 'action', time: '10:42:14', message: 'Response generated (Lat: 840ms). Pushing to UI.' },
  ]);

  const [activeFilter, setActiveFilter] = useState('all');
  const logsEndRef = useRef(null);

  // Auto-scroll to the newest log
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Color mapping for different log types
  const logStyles = {
    system: 'text-slate-400',
    memory: 'text-purple-400',
    trigger: 'text-emerald-400',
    thought: 'text-cyan-400',
    network: 'text-blue-400',
    warning: 'text-amber-400',
    action: 'text-white font-medium',
  };

  const filteredLogs = activeFilter === 'all' 
    ? logs 
    : logs.filter(log => log.type === activeFilter);

  return (
    <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col overflow-hidden">
      
      {/* Header & Vitals */}
      <div className="p-4 border-b border-white/10 bg-black/40 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <h1 className="text-xs font-semibold text-slate-300 uppercase tracking-widest flex items-center gap-2">
          <span className="text-lg">⚙️</span> Internal Diagnostics
        </h1>
        
        {/* Hardware / Inference Vitals */}
        <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-wider text-slate-500">
          <div className="flex items-center gap-2">
            <span>Infer Latency:</span>
            <span className="text-emerald-400">840ms</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Context:</span>
            <span className="text-cyan-400">4.1k / 8k</span>
          </div>
          <div className="flex items-center gap-2">
            <span>VRAM:</span>
            <span className="text-purple-400">14.2 GB</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-4 py-2 border-b border-white/5 bg-black/20 flex gap-2 shrink-0 overflow-x-auto">
        {['all', 'thought', 'network', 'memory', 'warning'].map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-3 py-1 rounded text-[10px] font-mono uppercase tracking-wider transition-colors ${
              activeFilter === filter 
                ? 'bg-white/10 text-white' 
                : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
      
      {/* Terminal Log Stream */}
      <div className="flex-1 p-4 overflow-y-auto bg-[#050505] custom-scrollbar">
        <div className="font-mono text-xs leading-relaxed space-y-1">
          {filteredLogs.map((log) => (
            <div key={log.id} className="flex gap-4 hover:bg-white/5 px-2 py-0.5 rounded transition-colors group">
              {/* Timestamp */}
              <span className="text-slate-600 shrink-0 group-hover:text-slate-400 transition-colors">
                [{log.time}]
              </span>
              
              {/* Log Type Badge (Optional visual indicator) */}
              <span className={`w-16 shrink-0 uppercase text-[9px] tracking-wider pt-0.5 ${logStyles[log.type]}`}>
                {log.type}
              </span>

              {/* Log Message */}
              <span className={logStyles[log.type]}>
                {log.type === 'thought' ? `> ${log.message}` : log.message}
              </span>
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </div>

    </div>
  );
}