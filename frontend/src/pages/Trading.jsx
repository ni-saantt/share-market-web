import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Download, Search } from 'lucide-react';
import MainPriceChart from '../components/MainPriceChart';

const myStocks = [
  { name: 'HDFC Bank', shares: 10, price: '₹1,598.00', total: '₹15,980.00', change: '+1.2%', up: true, selected: true },
  { name: 'TATA Motors', shares: 25, price: '₹1,264.50', total: '₹31,612.50', change: '+2.5%', up: true, selected: false },
  { name: 'SBI Cards', shares: 40, price: '₹755.00', total: '₹30,200.00', change: '-0.8%', up: false, selected: false },
  { name: 'Mphasis', shares: 5, price: '₹2,398.00', total: '₹11,990.00', change: '+0.5%', up: true, selected: false },
  { name: 'IDFC First Bank', shares: 150, price: '₹85.50', total: '₹12,825.00', change: '-1.5%', up: false, selected: false },
  { name: 'Rajesh Exports', shares: 8, price: '₹430.00', total: '₹3,440.00', change: '-0.2%', up: false, selected: false },
];

export default function Trading() {
  const [selectedStock, setSelectedStock] = useState(myStocks[0]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Horizontal Stock List */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
        {myStocks.map((stock) => (
          <div 
            key={stock.name} 
            onClick={() => setSelectedStock(stock)}
            className={`min-w-[200px] p-4 rounded-xl cursor-pointer transition-all border ${
              stock.selected || selectedStock.name === stock.name
                ? 'bg-blue-50/50 border-blue-200 shadow-sm' 
                : 'bg-white border-slate-200 hover:border-blue-100 hover:shadow-sm'
            }`}
          >
             <div className="flex items-start justify-between mb-3">
               <div className="flex items-center gap-2.5">
                 <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 shadow-sm flex items-center justify-center font-bold text-slate-700">
                   {stock.name.charAt(0)}
                 </div>
                 <div>
                   <h4 className="text-sm font-bold text-slate-800 leading-tight">{stock.name}</h4>
                   <span className="text-[11px] text-slate-500 font-medium">{stock.shares} Shares</span>
                 </div>
               </div>
               {stock.up ? 
                 <ArrowUpRight className="h-4 w-4 text-emerald-500" /> : 
                 <ArrowDownRight className="h-4 w-4 text-rose-500" />
               }
             </div>
             <div className="flex items-end justify-between">
               <div>
                 <div className={`text-sm font-bold ${stock.up ? 'text-emerald-600' : 'text-rose-600'}`}>
                   {stock.price}
                 </div>
                 <div className="text-[11px] text-slate-500 font-medium tracking-tight mt-0.5">
                   ({stock.total})
                 </div>
               </div>
               <div className="h-6 w-12 flex items-center justify-center">
                 {/* Mini Sparkline Placeholder */}
                 <svg viewBox="0 0 50 20" className={`w-full h-full ${stock.up ? 'stroke-emerald-400' : 'stroke-rose-400'}`} fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                   {stock.up ? <polyline points="0,20 10,15 20,18 30,5 40,10 50,0"/> : <polyline points="0,0 10,10 20,5 30,18 40,15 50,20"/>}
                 </svg>
               </div>
             </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Main Chart Section */}
        <div className="xl:w-2/3 space-y-6">
          <div className="card shadow-sm border-slate-200">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                 <h2 className="text-lg font-bold text-slate-800">Statistic Chart</h2>
                 <div className="flex bg-slate-100 rounded-lg p-1 mt-3 w-fit border border-slate-200">
                   {['Day', '5 day', '1 month', '6 month', '1 year'].map((tab, i) => (
                      <button key={tab} className={`px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-md transition-all ${i === 1 ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50' : 'text-slate-500 hover:text-slate-800'}`}>
                        {tab}
                      </button>
                   ))}
                 </div>
              </div>
              <div className="flex items-center gap-4 text-right">
                <div className="hidden sm:block">
                  <div className="flex items-center gap-2 justify-end">
                    <div className="w-5 h-5 rounded-md bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-[10px] shadow-sm">{selectedStock.name.charAt(0)}</div>
                    <span className="font-bold text-slate-800">{selectedStock.name}</span>
                  </div>
                  <div className={`text-sm font-bold ${selectedStock.up ? 'text-emerald-600' : 'text-rose-600'} flex items-center justify-end gap-1 mt-1 tracking-tight`}>
                    {selectedStock.price}
                    <span className="text-[10.5px] text-slate-500 font-medium ml-1.5">({selectedStock.total})</span>
                  </div>
                </div>
                <button className="p-2 border border-slate-200 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors shadow-sm">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="p-5 h-[420px]">
              <MainPriceChart />
            </div>
          </div>
        </div>

        {/* Right Section: Portfolio Bar Chart & Actions */}
        <div className="xl:w-1/3 space-y-6">
          <div className="card shadow-sm border-slate-200 p-6 flex flex-col h-full">
            <div className="flex items-center justify-between gap-2 mb-8">
               <div>
                 <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">Portfolio</h2>
                 <div className="text-[26px] font-extrabold text-slate-800 tracking-tight mt-1">₹1,465,600 <span className="text-xs font-bold text-slate-400 ml-1 uppercase">IND</span></div>
               </div>
               <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-500 shadow-sm">
                 <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                 2024
               </div>
            </div>

            {/* Mock Bar Chart for Monthly Portfolio */}
            <div className="h-44 w-full flex items-end justify-between gap-1 px-1 pb-4 border-b border-slate-100 mt-auto">
              {[
                {m: 'Jan', h: '40%', c: 'bg-[#6ee7b7]'},
                {m: 'Feb', h: '60%', c: 'bg-[#93c5fd]'},
                {m: 'Mar', h: '30%', c: 'bg-[#fcd34d]'},
                {m: 'Apr', h: '80%', c: 'bg-[#c4b5fd]'},
                {m: 'May', h: '50%', c: 'bg-[#6ee7b7]'},
                {m: 'Jun', h: '90%', c: 'bg-[#60a5fa]'}
              ].map(bar => (
                <div key={bar.m} className="flex flex-col items-center gap-2 w-full group">
                  <div className={`w-full max-w-[28px] rounded-t-[4px] ${bar.c} opacity-90 transition-all group-hover:opacity-100 group-hover:scale-y-105 origin-bottom`} style={{ height: bar.h }}></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{bar.m}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex-none">
              <div className="relative group">
                <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium group-hover:border-blue-200" />
                <Search className="h-[18px] w-[18px] absolute left-3.5 top-2.5 text-slate-400" />
              </div>

              <div className="mt-4 p-4 rounded-xl border border-blue-100/60 bg-gradient-to-br from-blue-50/80 to-blue-50/30">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-bold text-blue-900">{selectedStock.name}</span>
                  <span className="font-extrabold text-slate-800 text-lg">{selectedStock.shares}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-medium">Mkt <span className="text-slate-800 ml-1 font-bold">{selectedStock.price}</span></span>
                  <span className="text-slate-500 font-medium">Avg <span className="text-slate-800 ml-1 font-bold">₹{parseFloat(selectedStock.price.replace(/[^\d.-]/g, '')) * 0.95 | 0}</span> <span className="text-emerald-500 font-bold tracking-tight text-[11px] ml-0.5">(+5%)</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
