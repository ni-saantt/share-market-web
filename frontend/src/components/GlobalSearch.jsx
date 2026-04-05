import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, TrendingUp, TrendingDown } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { getStockLogo } from '../lib/marketUtils';

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.trim().length < 1) {
        setSuggestions([]);
        return;
      }
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:8000/market/search/suggest?q=${query}`);
        setSuggestions(res.data);
        setIsOpen(true);
      } catch (err) {
        console.error("Suggestions fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleSelect = (stock) => {
    navigate(`/trading?symbol=${stock.symbol}`);
    setIsOpen(false);
    setQuery('');
  };

  const filteredSuggestions = suggestions.filter(s => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Stocks') return s.type === 'EQUITY';
    if (activeTab === 'ETF') return s.type === 'ETF';
    return true;
  });

  return (
    <div className="relative w-full max-w-xl mx-auto z-50 font-outfit" ref={searchRef}>
      <div className="relative group">
        <input 
          type="text" 
          placeholder="Search all stocks, ETFs & indices..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 0 && setIsOpen(true)}
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all shadow-sm group-hover:border-blue-300 text-sm font-medium"
        />
        <div className="absolute left-4 top-4 text-slate-400">
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
        </div>
      </div>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Tabs UI */}
          <div className="flex gap-4 px-6 py-4 border-b border-slate-50 bg-slate-50/50">
            {['All', 'Stocks', 'ETF'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full transition-all ${
                  activeTab === tab 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'text-slate-400 hover:text-slate-600'
                }`}
              >{tab}</button>
            ))}
          </div>

          <div className="max-h-[480px] overflow-y-auto custom-scrollbar">
            {filteredSuggestions.length > 0 ? (
              <div className="p-2">
                {filteredSuggestions.map((stock) => (
                  <div 
                    key={stock.symbol}
                    onClick={() => handleSelect(stock)}
                    className="flex items-center justify-between p-3.5 hover:bg-slate-50 cursor-pointer rounded-2xl transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-white border border-slate-100 flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm uppercase overflow-hidden relative group-hover:shadow-md transition-all">
                        {(() => {
                          const logoUrl = getStockLogo(stock.symbol);
                          return logoUrl ? (
                            <img 
                              src={logoUrl} 
                              alt={stock.symbol} 
                              className="w-7 h-7 object-contain"
                              onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = stock.symbol.charAt(0); }}
                            />
                          ) : stock.symbol.charAt(0);
                        })()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-[13px] font-bold text-slate-800">{stock.symbol.split('.')[0]}</h4>
                          {stock.exchange && (
                            <span className="text-[8px] font-black text-slate-300 border border-slate-100 px-1.5 py-0.5 rounded-sm uppercase tracking-tighter">{stock.exchange}</span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">{stock.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
                       <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 uppercase tracking-widest shadow-sm">View Chart</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center space-y-3">
                 <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
                    <Search className="h-6 w-6 text-slate-200" />
                 </div>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No matching results found</p>
              </div>
            )}
          </div>
          
          <div className="bg-slate-900 p-4 border-t border-slate-800 flex items-center justify-between gap-2 shadow-2xl">
             <div className="flex items-center gap-2">
                <TrendingUp className="h-3 w-3 text-cyan-400" />
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Global Market Intelligence</span>
             </div>
             <button className="text-[9px] font-black text-cyan-400 uppercase tracking-widest hover:underline">Market Status: Open</button>
          </div>
        </div>
      )}
    </div>
  );
}
