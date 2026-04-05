import React, { useState, useEffect } from 'react';
import PerformanceChart from '../components/PerformanceChart';
import AllocationChart from '../components/AllocationChart';
import { TrendingUp, TrendingDown, Info, PieChart, Loader2 } from 'lucide-react';
import axios from 'axios';
import { supabase } from '../lib/supabase';

const mutualFunds = [
  { name: 'Aditya Birla Sun Life PSU Equity', category: 'Equity Sectoral / Thematic', return: '41.48%' },
  { name: 'Quant Small Cap Fund', category: 'Equity Small Cap', return: '34.38%' },
  { name: 'Motilal Oswal Midcap Fund', category: 'Equity Mid Cap', return: '40.40%' },
  { name: 'Nippon India Multi Cap Fund', category: 'Equity Multi Cap', return: '32.64%' },
];

export default function Dashboard() {
  const [chartData, setChartData] = useState([]);
  const [marketStats, setMarketStats] = useState(null);
  const [userHoldings, setUserHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setLoading(true);
        // 1. Fetch User Holdings from Supabase
        const { data: holdings, error: hError } = await supabase
          .from('holdings')
          .select('*');
        
        if (hError) {
          console.warn("Holdings table might not exist yet:", hError);
          setUserHoldings([]);
        } else {
          setUserHoldings(holdings || []);
        }

        // 2. Fetch market data for a benchmark if they have no holdings
        const mainSymbol = (holdings && holdings.length > 0) ? holdings[0].symbol : 'RELIANCE.NS';

        const [historyRes, statsRes] = await Promise.all([
          axios.get(`http://localhost:8000/market/history/${mainSymbol}?period=1mo`),
          axios.get(`http://localhost:8000/market/price/${mainSymbol}`)
        ]);
        
        setChartData(historyRes.data);
        setMarketStats(statsRes.data);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchDashboardData();
  }, []);

  const portfolioValue = userHoldings.length > 0 ? "Calculating..." : "₹0";
  const totalReturns = userHoldings.length > 0 ? "Calculating..." : "₹0";

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-outfit">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Column: Portfolio Overview & AI Intelligence */}
        <div className="lg:w-2/3 space-y-6">
          
          {/* Top Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="card p-5 relative overflow-hidden group border-slate-200">
              <div className="relative z-10">
                <h3 className="text-slate-500 text-sm font-medium mb-1 capitalize tracking-wide">Current Portfolio Value</h3>
                <div className="text-3xl font-bold text-slate-800 tracking-tight">
                  {portfolioValue}
                </div>
                <div className={`mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-bold border ${
                  userHoldings.length > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-100/50' : 'bg-slate-50 text-slate-400 border-slate-100'
                }`}>
                  {userHoldings.length > 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {userHoldings.length > 0 ? "+0.00%" : "0.00%"} (<span className="opacity-80 font-medium">Daily</span>)
                </div>
              </div>
              <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-4 translate-y-4 group-hover:scale-110 transition-transform duration-500">
                <PieChart className="h-24 w-24" />
              </div>
            </div>
            
            <div className="card p-5 relative overflow-hidden group border-slate-200">
              <div className="relative z-10">
                <h3 className="text-slate-500 text-sm font-medium mb-1 capitalize tracking-wide">Total Returns</h3>
                <div className="text-3xl font-bold text-slate-800 tracking-tight">{totalReturns}</div>
                 <div className={`mt-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-bold border ${
                  userHoldings.length > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-100/50' : 'bg-slate-50 text-slate-400 border-slate-100'
                }`}>
                  {userHoldings.length > 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {userHoldings.length > 0 ? "+0.00%" : "0.00%"} (<span className="opacity-80 font-medium">All Time</span>)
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
                      AIQuant Assistant
                    </h3>
                    <Info className="h-4 w-4 text-blue-300 cursor-pointer hover:text-white transition-colors" />
                  </div>
                  <div className="text-[17px] font-semibold leading-snug tracking-tight">
                    {userHoldings.length > 0 ? "Analyzing your latest trade..." : "Welcome! Start trading to activate AI insights."}
                  </div>
                </div>
                <button 
                  onClick={() => window.location.href='/trading'}
                  className="mt-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 text-white backdrop-blur-sm text-xs font-bold w-fit border border-white/20 shadow-sm hover:bg-white/20 transition-all uppercase tracking-wider"
                >
                  View Market Trends
                </button>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="card p-5 flex flex-col justify-between shadow-sm border-slate-200 min-h-[450px]">
            <div className="flex justify-between items-center mb-6">
               <div>
                 <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wide">
                   {userHoldings.length > 0 ? "Portfolio Performance" : "Market Preview: RELIANCE"}
                 </h2>
                 <p className="text-sm text-slate-500 font-medium">
                   {userHoldings.length > 0 ? "Your actual paper trading performance" : "Experience live market data with AIQuant"}
                 </p>
               </div>
               <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200">
                 {['Day', '1 month', '6 month', '1 year'].map((tab) => (
                    <button key={tab} className={`px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-md transition-all ${tab === '1 month' ? 'bg-white text-blue-600 shadow-sm border border-slate-200/50' : 'text-slate-500 hover:text-slate-800'}`}>
                      {tab}
                    </button>
                 ))}
               </div>
            </div>
            
            <div className="flex-1 w-full flex items-center justify-center">
              {loading ? (
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
                  <span className="text-sm text-slate-400 font-bold uppercase tracking-widest">Waking up AIQuant...</span>
                </div>
              ) : (
                <div className="h-72 w-full">
                   <PerformanceChart data={chartData} />
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Allocation */}
        <div className="lg:w-1/3 space-y-6">
           <div className="card p-5 h-full flex flex-col shadow-sm border-slate-200 min-h-[450px]">
             <div className="flex items-center justify-between mb-4">
               <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wide">Allocation</h2>
               <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                 <PieChart className="h-4 w-4 text-slate-400" />
               </div>
             </div>
             
             {userHoldings.length > 0 ? (
               <>
                 <div className="h-[210px] w-full relative mb-6">
                   <AllocationChart />
                   <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-1">
                     <span className="text-xl font-bold text-slate-800">{portfolioValue}</span>
                     <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Total</span>
                   </div>
                 </div>
                 <div className="space-y-2.5 mt-auto flex-1">
                    {/* Dynamic holdings will go here */}
                 </div>
               </>
             ) : (
               <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4">
                 <div className="p-4 bg-slate-50 rounded-full border border-slate-100">
                    <TrendingUp className="h-8 w-8 text-slate-300" />
                 </div>
                 <div>
                   <h4 className="font-bold text-slate-700 mb-1 leading-tight">No Holdings Yet</h4>
                   <p className="text-xs text-slate-500 font-medium">Your portfolio allocation will appear here once you place your first trade.</p>
                 </div>
                 <button 
                  onClick={() => window.location.href='/trading'}
                  className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-[0.98]"
                 >
                   Start Paper Trading
                 </button>
               </div>
             )}
           </div>
        </div>
      </div>

      {/* Modern Transactions / Watchlist Section */}
      <div className="card shadow-sm overflow-hidden border-slate-200">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white">
           <div className="flex items-center gap-3">
             <h2 className="text-lg font-extrabold text-slate-800 uppercase tracking-tighter italic">Recent Activity</h2>
             <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest bg-blue-50 text-blue-600 rounded-lg border border-blue-100">Simulated</span>
           </div>
           <button className="text-xs font-bold text-blue-600 underline">View Full Journal</button>
        </div>
        
        {userHoldings.length > 0 ? (
          <div className="overflow-x-auto">
             {/* Transaction table logic */}
          </div>
        ) : (
          <div className="p-20 flex flex-col items-center justify-center text-center space-y-4">
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest font-outfit">Your trading history is empty</p>
            <div className="h-px w-20 bg-slate-100"></div>
          </div>
        )}
      </div>
    </div>
  );
}
