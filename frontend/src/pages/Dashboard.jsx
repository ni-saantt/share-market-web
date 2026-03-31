import React from 'react';
import PerformanceChart from '../components/PerformanceChart';
import AllocationChart from '../components/AllocationChart';
import { TrendingUp, TrendingDown, Info, PieChart } from 'lucide-react';

const mutualFunds = [
  { name: 'Aditya Birla Sun Life PSU Equity', category: 'Equity Sectoral / Thematic', return: '41.48%' },
  { name: 'Quant Small Cap Fund', category: 'Equity Small Cap', return: '34.38%' },
  { name: 'Motilal Oswal Midcap Fund', category: 'Equity Mid Cap', return: '40.40%' },
  { name: 'Nippon India Multi Cap Fund', category: 'Equity Multi Cap', return: '32.64%' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Portfolio Overview & AI Intelligence */}
        <div className="lg:w-2/3 space-y-6">
          
          {/* Top Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card p-5 relative overflow-hidden group border-slate-200">
              <div className="relative z-10">
                <h3 className="text-slate-500 text-sm font-medium mb-1">Portfolio Value</h3>
                <div className="text-3xl font-bold text-slate-800 tracking-tight">₹1,465,600</div>
                <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100/50">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +2.45% (<span className="opacity-80">Today</span>)
                </div>
              </div>
              <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-4 translate-y-4 group-hover:scale-110 transition-transform duration-500">
                <PieChart className="h-24 w-24" />
              </div>
            </div>
            
            <div className="card p-5 relative overflow-hidden group border-slate-200">
              <div className="relative z-10">
                <h3 className="text-slate-500 text-sm font-medium mb-1">Total Returns</h3>
                <div className="text-3xl font-bold text-slate-800 tracking-tight">₹324,500</div>
                 <div className="mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100/50">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +14.2% (<span className="opacity-80">All Time</span>)
                </div>
              </div>
              <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-4 translate-y-4 group-hover:scale-110 transition-transform duration-500">
                <TrendingUp className="h-24 w-24" />
              </div>
            </div>

            {/* AI Pre-Trade Insights */}
             <div className="card p-5 bg-gradient-to-br from-[#0f172a] to-[#1e3a8a] text-white border-none shadow-lg relative overflow-hidden group">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-blue-200 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.8)]"></span>
                      AIQuant Insights
                    </h3>
                    <Info className="h-4 w-4 text-blue-300 cursor-pointer hover:text-white transition-colors" />
                  </div>
                  <div className="text-[17px] font-semibold leading-snug tracking-tight">Daily drift analysis active</div>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 text-white backdrop-blur-sm text-xs font-medium w-fit border border-white/10 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path></svg>
                  Cautious Trading Personality
                </div>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="card p-5 flex flex-col justify-between shadow-sm border-slate-200">
            <div className="flex justify-between items-center mb-6">
               <div>
                 <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                   Statistic Chart
                 </h2>
                 <p className="text-sm text-slate-500">Overall Portfolio Performance</p>
               </div>
               <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                 {['Day', '5 day', '1 month', '6 month', '1 year'].map((tab, i) => (
                    <button key={tab} className={`px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-md transition-all ${i === 1 ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50' : 'text-slate-500 hover:text-slate-800'}`}>
                      {tab}
                    </button>
                 ))}
               </div>
            </div>
            <div className="h-72 w-full">
               <PerformanceChart />
            </div>
          </div>

        </div>

        {/* Right Column: Allocation */}
        <div className="lg:w-1/3 space-y-6">
           <div className="card p-5 h-full flex flex-col shadow-sm border-slate-200">
             <div className="flex items-center justify-between mb-4">
               <h2 className="text-lg font-bold text-slate-800">Allocation</h2>
               <button className="text-slate-400 hover:text-blue-600 transition-colors bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
               </button>
             </div>
             
             <div className="h-[210px] w-full relative mb-6">
               <AllocationChart />
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-1">
                 <span className="text-xl font-bold text-slate-800">₹1.4M</span>
                 <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Invested</span>
               </div>
             </div>
             
             <div className="space-y-2.5 mt-auto flex-1">
                <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer">
                  <div className="flex items-center gap-3"><div className="w-3.5 h-3.5 rounded bg-[#1e3a8a] shadow-sm"></div><span className="text-slate-700 font-semibold">Equity Funds</span></div>
                  <span className="font-bold text-slate-800">35%</span>
                </div>
                <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer">
                  <div className="flex items-center gap-3"><div className="w-3.5 h-3.5 rounded bg-[#2563eb] shadow-sm"></div><span className="text-slate-700 font-semibold">Small Cap</span></div>
                  <span className="font-bold text-slate-800">25%</span>
                </div>
                <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer">
                  <div className="flex items-center gap-3"><div className="w-3.5 h-3.5 rounded bg-[#3b82f6] shadow-sm"></div><span className="text-slate-700 font-semibold">Large Cap</span></div>
                  <span className="font-bold text-slate-800">20%</span>
                </div>
                <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer">
                  <div className="flex items-center gap-3"><div className="w-3.5 h-3.5 rounded bg-[#93c5fd] shadow-sm"></div><span className="text-slate-700 font-semibold">Mid Cap</span></div>
                  <span className="font-bold text-slate-800">15%</span>
                </div>
                <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 cursor-pointer">
                  <div className="flex items-center gap-3"><div className="w-3.5 h-3.5 rounded bg-[#dbeafe] shadow-sm"></div><span className="text-slate-700 font-semibold">Debt / Bonds</span></div>
                  <span className="font-bold text-slate-800">5%</span>
                </div>
             </div>
           </div>
        </div>
      </div>

      {/* Mutual Funds List (Bottom Section) */}
      <div className="card shadow-sm overflow-hidden border-slate-200">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white">
           <div className="flex items-center gap-3">
             <h2 className="text-lg font-bold text-slate-800">Mutual Funds</h2>
             <span className="px-2.5 py-1 pb-0.5 text-[10px] font-bold uppercase tracking-wide bg-blue-50 text-blue-600 rounded-md border border-blue-100">Current Invested</span>
           </div>
           <div className="flex gap-2 w-full sm:w-auto">
             <div className="relative flex-1 sm:w-64">
               <input type="text" placeholder="Search funds..." className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium" />
               <svg xmlns="http://www.w3.org/2000/svg" className="h-[18px] w-[18px] absolute left-3 top-2.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
             </div>
             <button className="p-2.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors shadow-sm bg-white">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
             </button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="text-[11px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th scope="col" className="px-6 py-4">Name</th>
                <th scope="col" className="px-6 py-4">Equity/Rank</th>
                <th scope="col" className="px-6 py-4">% Returns</th>
                <th scope="col" className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/80">
              {mutualFunds.map((fund, idx) => (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors group cursor-pointer bg-white">
                  <td className="px-6 py-4.5 font-bold text-slate-700 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-blue-600 font-bold border border-blue-200 shadow-sm relative overflow-hidden">
                      {fund.name.charAt(0)}
                      <div className="absolute inset-0 bg-white/20"></div>
                    </div>
                    {fund.name}
                  </td>
                  <td className="px-6 py-4.5 text-slate-500 font-medium flex items-center gap-2">
                    {fund.category}
                    {idx < 2 && <span className="flex text-amber-400 drop-shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    </span>}
                  </td>
                  <td className="px-6 py-4.5 text-slate-800 font-bold">{fund.return}</td>
                  <td className="px-6 py-4.5 text-right">
                    <button className="p-1.5 rounded-md text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
