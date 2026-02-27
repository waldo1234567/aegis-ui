import React, { useState, useRef, useEffect, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

export default function MemoryPage() {
  const graphRef = useRef();
  const [containerDimensions, setContainerDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef(null);

  // Mocking her internal memory network
  const [graphData] = useState({
    nodes: [
      { id: 'Waldo', group: 1, val: 20, name: 'User: Waldo' },
      { id: 'Neuro-Jarvis', group: 2, val: 25, name: 'System Identity' },
      { id: 'CS', group: 3, val: 15, name: 'Computer Science' },
      { id: 'Taichung', group: 4, val: 10, name: 'Location Context' },
      { id: 'twscrape', group: 5, val: 12, name: 'Module: twscrape' },
      { id: 'X_API', group: 5, val: 18, name: 'X API Authentication' },
      { id: 'Rate_Limit', group: 6, val: 8, name: 'Error: Rate Limit' },
      { id: 'Python', group: 3, val: 14, name: 'Language: Python' }
    ],
    links: [
      { source: 'Waldo', target: 'Neuro-Jarvis', value: 5 },
      { source: 'Waldo', target: 'CS', value: 3 },
      { source: 'Waldo', target: 'Taichung', value: 2 },
      { source: 'Waldo', target: 'twscrape', value: 4 },
      { source: 'twscrape', target: 'X_API', value: 5 },
      { source: 'X_API', target: 'Rate_Limit', value: 4 },
      { source: 'CS', target: 'Python', value: 4 },
      { source: 'twscrape', target: 'Python', value: 3 }
    ]
  });

  const [activeNode, setActiveNode] = useState(null);

  // Make the canvas responsive to the glassmorphism container
  useEffect(() => {
    if (containerRef.current) {
      setContainerDimensions({
        width: containerRef.current.clientWidth,
        height: containerRef.current.clientHeight
      });
    }
    
    // Optional: Add a subtle rotation or "breathing" effect to the graph on load
    if (graphRef.current) {
      graphRef.current.d3Force('charge').strength(-200); // Spread nodes out
      graphRef.current.zoom(1.5, 2000); // Smooth zoom in on load
    }
  }, []);

  // Custom rendering for nodes to fit the Cyber-Slate theme
  const paintNode = useCallback((node, ctx, globalScale) => {
    const label = node.name;
    const fontSize = 12 / globalScale;
    ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
    
    // Node styling based on group
    const isFocused = activeNode?.id === node.id;
    ctx.fillStyle = isFocused ? '#06b6d4' : (node.group === 1 || node.group === 2 ? '#8b5cf6' : '#64748b');
    
    // Draw glowing node
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.val / 3, 0, 2 * Math.PI, false);
    ctx.fill();
    
    if (isFocused) {
       ctx.shadowBlur = 15;
       ctx.shadowColor = '#06b6d4';
    } else {
       ctx.shadowBlur = 0;
    }

    // Draw label
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isFocused ? '#ffffff' : '#cbd5e1';
    ctx.fillText(label, node.x, node.y + (node.val / 2) + fontSize);
  }, [activeNode]);

  return (
    <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col overflow-hidden relative shadow-2xl">
      
      {/* Floating UI: Graph Stats */}
      <div className="absolute top-6 left-6 z-10 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl p-4 min-w-50 pointer-events-none">
        <h1 className="text-xs font-semibold text-cyan-400 uppercase tracking-widest flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
          Semantic Network
        </h1>
        <div className="flex flex-col gap-2 text-[10px] font-mono uppercase tracking-wider text-slate-400">
          <div className="flex justify-between">
            <span>Active Nodes:</span>
            <span className="text-slate-200">{graphData.nodes.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Neural Links:</span>
            <span className="text-slate-200">{graphData.links.length}</span>
          </div>
        </div>
      </div>

      {/* Floating UI: Node Inspector */}
      {activeNode && (
        <div className="absolute top-6 right-6 z-10 bg-black/60 backdrop-blur-xl border border-cyan-500/30 rounded-xl p-4 w-64 animate-in fade-in slide-in-from-right-4">
          <h2 className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1">Inspecting Node</h2>
          <p className="text-sm text-cyan-50 font-medium mb-3">{activeNode.name}</p>
          <div className="text-[10px] font-mono text-slate-400 space-y-1">
            <p>ID: {activeNode.id}</p>
            <p>Weight: {activeNode.val}</p>
            <p>Connections: {graphData.links.filter(l => l.source.id === activeNode.id || l.target.id === activeNode.id).length}</p>
          </div>
        </div>
      )}

      {/* The Physics Canvas */}
      <div className="flex-1 bg-[#050505]/80 cursor-crosshair" ref={containerRef}>
        {containerDimensions.width > 0 && (
          <ForceGraph2D
            ref={graphRef}
            width={containerDimensions.width}
            height={containerDimensions.height}
            graphData={graphData}
            nodeCanvasObject={paintNode}
            linkColor={() => 'rgba(255, 255, 255, 0.1)'}
            linkWidth={1}
            onNodeClick={(node) => {
              setActiveNode(node);
              // Center the camera on the clicked node
              graphRef.current.centerAt(node.x, node.y, 1000);
              graphRef.current.zoom(2, 1000);
            }}
            onBackgroundClick={() => setActiveNode(null)}
          />
        )}
      </div>
      
    </div>
  );
}