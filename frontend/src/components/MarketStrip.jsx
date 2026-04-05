import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

export default function MarketStrip() {
  const [indices, setIndices] = useState([]);

  useEffect(() => {
    const fetchIndices = async () => {
      try {
        const res = await axios.get('http://localhost:8000/market/indices');
        setIndices(res.data);
      } catch (err) {
        console.error("Indices fetch failed", err);
      }
    };
    fetchIndices();
    const interval = setInterval(fetchIndices, 30000); // 30s refresh
    return () => clearInterval(interval);
  }, []);

  if (indices.length === 0) return null;

  return (
    <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200 overflow-x-auto scrollbar-none sticky top-[73px] z-10 font-outfit shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-2.5 flex items-center gap-8 min-w-max">
        {indices.map((idx) => (
          <div key={idx.symbol} className="flex items-center gap-3 group cursor-default">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{idx.name}</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-slate-800 tracking-tight">₹{idx.value.toLocaleString()}</span>
              <div className={`flex items-center text-[11px] font-bold ${idx.change >= 0 ? 'text-emerald-500 bg-emerald-50' : 'text-rose-500 bg-rose-50'} px-2 py-0.5 rounded-md border ${idx.change >= 0 ? 'border-emerald-100' : 'border-rose-100'}`}>
                {idx.change >= 0 ? <TrendingUp className="h-2.5 w-2.5 mr-1" /> : <TrendingDown className="h-2.5 w-2.5 mr-1" />}
                {idx.change > 0 ? '+' : ''}{idx.change} ({idx.change_pct}%)
              </div>
            </div>
            <div className="h-4 w-px bg-slate-100 ml-2 group-last:hidden"></div>
          </div>
        ))}
        <div className="ml-auto hidden xl:flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
           <Activity className="h-3 w-3 text-blue-500 animate-pulse" />
           <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Live Exchange Feed</span>
        </div>
      </div>
    </div>
  );
}
