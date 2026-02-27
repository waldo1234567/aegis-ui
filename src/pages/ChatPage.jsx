import React, { useState, useRef, useEffect } from 'react';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'System initialized. All sub-routines operational. How can I assist you today, Waldo?',
      timestamp: '10:42 AM',
    },
    {
      id: 2,
      sender: 'user',
      text: 'Can you pull up the recent error logs for the twscrape module? The X API authentication keeps failing.',
      timestamp: '10:45 AM',
    },
    {
      id: 3,
      sender: 'ai',
      text: 'Scanning logs now. It appears the session cookies are either expired or the IP rate limit was triggered. I suggest rotating the proxies or initiating a token refresh sequence. Shall I draft the script for that?',
      timestamp: '10:45 AM',
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  // Auto-scroll to the newest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const newMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue('');

    // Simulate her "thinking" and replying after a short delay
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: 'Processing request... updating internal memory nodes.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }, 1500);
  };

  return (
    <div className="flex-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col overflow-hidden relative shadow-2xl">
      
      {/* Header */}
      <div className="h-14 border-b border-white/10 flex items-center px-6 bg-black/20 flex-shrink-0 z-10">
        <h1 className="text-xs font-semibold text-slate-300 uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
          Active Data Stream
        </h1>
      </div>
      
      {/* Message History */}
      <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6 custom-scrollbar">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex flex-col max-w-[80%] ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
          >
            {/* Sender Label */}
            <span className="text-[10px] uppercase tracking-wider text-slate-500 mb-1 px-1">
              {msg.sender === 'user' ? 'Waldo' : 'Neuro-Jarvis'}
            </span>
            
            {/* Message Bubble */}
            <div className={`px-5 py-3 text-sm leading-relaxed backdrop-blur-sm ${
              msg.sender === 'user' 
                ? 'bg-white/10 border border-white/20 text-slate-200 rounded-2xl rounded-tr-sm' 
                : 'bg-cyan-950/30 border border-cyan-500/30 text-cyan-50 rounded-2xl rounded-tl-sm shadow-[0_0_15px_rgba(6,182,212,0.05)]'
            }`}>
              {msg.text}
            </div>
            
            {/* Timestamp */}
            <span className="text-[10px] text-slate-600 mt-1 px-1">
              {msg.timestamp}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="p-4 border-t border-white/10 bg-black/40 z-10">
        <form onSubmit={handleSendMessage} className="relative flex items-center">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Initiate command..." 
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-4 pr-12 py-3.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-slate-600 shadow-inner" 
          />
          <button 
            type="submit" 
            disabled={!inputValue.trim()}
            className="absolute right-2 p-2 text-slate-400 hover:text-cyan-400 disabled:opacity-50 disabled:hover:text-slate-400 transition-colors"
          >
            {/* Minimalist Send Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </form>
      </div>
      
      {/* Optional: Add this CSS to your global stylesheet for a sleek scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(6,182,212,0.5); }
      `}} />
    </div>
    );
}
