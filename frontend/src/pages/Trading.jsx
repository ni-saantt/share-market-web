import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, TrendingDown, Activity, ArrowUpRight, 
  ArrowDownRight, Loader2, Info, AlertCircle, Zap, 
  ChevronRight, BarChart3, Newspaper, LayoutGrid, Target, X,
  Megaphone, CreditCard, PieChart, Layers, Calendar, Search, Filter,
  Layers2, Compass, ShieldCheck, Gauge
} from 'lucide-react';
import axios from 'axios';
import MainPriceChart from '../components/MainPriceChart';
import Sparkline from '../components/Sparkline';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

import { getStockLogo } from '../lib/marketUtils';

const BRAND_COLOR = {
  gain: "#00d09c",
  loss: "#eb5b3c",
  primary: "#12b7b6"
};

export default function Trading() {
  const [searchParams] = useSearchParams();
  const symbol = searchParams.get('symbol');
  const [movers, setMovers] = useState({ gainers: [], losers: [] });
  const [mostTraded, setMostTraded] = useState([]);
  const [signals, setSignals] = useState({});
  const [sectors, setSectors] = useState([]);
  const [news, setNews] = useState([]);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [stockData, setStockData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [moverTab, setMoverTab] = useState('gainers');
  const [showAnalysis, setShowAnalysis] = useState(false);

  useEffect(() => {
    async function fetchSignals() {
      const screenStocks = ["RELIANCE.NS", "TCS.NS", "INFY.NS", "HDFCBANK.NS"];
      const signalsData = {};
      await Promise.all(screenStocks.map(async (sym) => {
        try {
          const res = await axios.get(`http://localhost:8000/market/signals/${sym}`);
          signalsData[sym] = res.data;
        } catch (e) {
          console.error(`Signal fetch failed for ${sym}`, e);
        }
      }));
      setSignals(signalsData);
    }

    async function fetchMarketData() {
      try {
        const [moversRes, sectorsRes, newsRes, tradedRes] = await Promise.all([
          axios.get('http://localhost:8000/market/top-movers'),
          axios.get('http://localhost:8000/market/sectors'),
          axios.get('http://localhost:8000/market/news'),
          axios.get('http://localhost:8000/market/most-traded')
        ]);
        setMovers(moversRes.data || { gainers: [], losers: [] });
        setSectors(sectorsRes.data || []);
        setNews(newsRes.data || []);
        setMostTraded(tradedRes.data || []);
      } catch (err) {
        console.error("Market discovery data fetch failed", err);
      }
    }
    
    fetchMarketData();
    fetchSignals();
    
    const interval = setInterval(() => {
      fetchMarketData();
      fetchSignals();
    }, 30000); 

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function fetchStockDetails() {
      if (!symbol) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        setAnalysisLoading(true);
        const [priceRes, chartRes, aiRes] = await Promise.all([
          axios.get(`http://localhost:8000/market/price/${symbol}`),
          axios.get(`http://localhost:8000/market/history/${symbol}`),
          axios.get(`http://localhost:8000/api/ai/analysis/${symbol}`)
        ]);
        setStockData(priceRes.data);
        setChartData(chartRes.data);
        setAiAnalysis(aiRes.data);
        setShowAnalysis(true);
      } catch (err) {
        console.error("Stock details fetch failed", err);
      } finally {
        setLoading(false);
        setAnalysisLoading(false);
      }
    }
    fetchStockDetails();
  }, [symbol]);

  // Mock sparkline data generator
  const getSparklineData = (isUp) => {
    const base = isUp ? [10, 11, 13, 12, 14, 15, 18] : [18, 17, 15, 16, 14, 13, 10];
    return base;
  };

  const StockCard = ({ stock }) => {
    const [logoError, setLogoError] = useState(false);
    const logoUrl = getStockLogo(stock.symbol);

    return (
      <div key={stock.symbol} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all cursor-pointer group">
        <div className="w-12 h-12 rounded-2xl bg-white border border-slate-50 flex items-center justify-center font-black text-xs text-slate-400 mb-5 group-hover:border-slate-100 shadow-sm transition-all overflow-hidden relative">
           {logoUrl && !logoError ? (
             <img 
               src={logoUrl} 
               alt={stock.symbol} 
               className="w-8 h-8 object-contain"
               onError={() => setLogoError(true)}
             />
           ) : (
             <>
               <div className="absolute inset-x-0 bottom-0 h-1 bg-slate-50 opacity-50"></div>
               {stock.symbol.charAt(0)}
             </>
           )}
        </div>
        <h4 className="text-[13px] font-bold text-slate-700 truncate tracking-tight mb-4">{stock.name}</h4>
        <div className="text-[15px] font-bold text-slate-900 tracking-tight">₹{stock.price}</div>
        <div className={`text-[12px] font-bold mt-1 ${stock.up ? 'text-[#00d09c]' : 'text-[#eb5b3c]'}`}>
          {stock.up ? '+' : ''}{stock.change} ({stock.pct}%)
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-[1600px] mx-auto pb-24 font-outfit px-4 lg:px-8">
      
      {/* --- TOP DISCOVERY ROW --- */}
      {!symbol && (
        <div className="flex flex-col lg:flex-row gap-8 mb-12 py-6">
          {/* Most Bought stocks list */}
          <div className="flex-1 min-w-0">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">Most bought stocks on AIQuant</h3>
                <button className="text-[#00d09c] text-sm font-bold flex items-center gap-1 hover:underline">See more <ChevronRight className="h-4 w-4" /></button>
             </div>
             <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { symbol: 'RELIANCE', name: 'Reliance Industries', price: '2,985.40', change: '71.20', pct: '2.45', up: true },
                  { symbol: 'TCS', name: 'Tata Consultancy Services', price: '3,842.15', change: '-40.50', pct: '1.08', up: false },
                  { symbol: 'INFY', name: 'Infosys Limited', price: '1,452.80', change: '24.15', pct: '1.68', up: true },
                  { symbol: 'TATAMOTORS', name: 'Tata Motors', price: '984.35', change: '12.45', pct: '1.28', up: true },
                ].map((stock) => <StockCard key={stock.symbol} stock={stock} />)}
             </div>
          </div>

          {/* Your Investments Section */}
          <div className="lg:w-[380px] shrink-0">
             <h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">Your investments</h3>
             <div className="bg-white h-[208px] rounded-[32px] border border-slate-100 shadow-sm flex flex-col items-center justify-center p-8 text-center group hover:border-slate-200 transition-all cursor-pointer">
                <div className="w-24 h-16 mb-6 relative opacity-20 group-hover:opacity-60 transition-opacity">
                   <div className="absolute inset-0 bg-slate-100 rounded-2xl transform -rotate-12 translate-x-2"></div>
                   <div className="absolute inset-0 bg-white rounded-2xl border border-slate-100 shadow-sm"></div>
                   <div className="absolute bottom-4 left-6 right-6 h-2 bg-[#00d09c]/40 rounded-full"></div>
                </div>
                <p className="text-[15px] font-bold text-slate-600 mb-1 tracking-tight">You haven&apos;t invested yet</p>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-[0.1em]">Start your wealth journey today</p>
             </div>
          </div>
        </div>
      )}

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex flex-col lg:flex-row gap-10">
        
        {symbol ? (
          /* STOCK SPECIFIC VIEW */
          <>
            <div className="flex-1 space-y-8">
              <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden min-h-[700px] flex flex-col">
                 {loading ? (
                   <div className="flex-1 flex flex-col items-center justify-center gap-4 bg-slate-50/10">
                      <Loader2 className="h-10 w-10 text-cyan-500 animate-spin" />
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Syncing Terminal...</p>
                   </div>
                 ) : (
                   <>
                     <div className="p-10 border-b border-slate-50 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-6">
                           <div className="w-16 h-16 rounded-[24px] bg-slate-900 text-white flex items-center justify-center font-black text-2xl shadow-xl shadow-slate-200 uppercase italic">
                              {stockData?.symbol.charAt(0)}
                           </div>
                           <div>
                              <div className="flex items-center gap-3">
                                <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">{stockData?.symbol.replace('.NS', '')}</h2>
                                <span className="text-[11px] font-bold bg-slate-50 text-slate-400 px-3 py-1 rounded-full border border-slate-100 uppercase tracking-widest">{stockData?.currency}</span>
                              </div>
                              <p className="text-xs font-bold text-slate-400 mt-1.5 uppercase tracking-widest">National Stock Exchange (NSE IND)</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <div className="text-4xl font-black text-slate-900 tracking-tighter">₹{stockData?.price.toLocaleString()}</div>
                           <div className={`text-sm font-black flex items-center gap-2 justify-end mt-2 ${stockData?.change_pct >= 0 ? 'text-[#00d09c]' : 'text-[#eb5b3c]'}`}>
                              {stockData?.change_pct >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                              {stockData?.change_pct >= 0 ? '+' : ''}{stockData?.change_pct}% Today
                           </div>
                        </div>
                     </div>
                     <div className="flex-1 p-10 min-h-[450px] bg-white">
                        <MainPriceChart data={chartData} />
                     </div>
                   </>
                 )}
              </div>
            </div>
            
            <div className="lg:w-[380px] shrink-0 space-y-8">
                <div className="bg-slate-900 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden group">
                   {analysisLoading ? (
                     <div className="h-80 flex flex-col items-center justify-center gap-5">
                        <Loader2 className="h-8 w-8 text-cyan-400 animate-spin" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan-300">Evaluating Alpha...</span>
                     </div>
                   ) : aiAnalysis && (
                     <>
                        <div className="flex items-center justify-between mb-10">
                           <div className="flex items-center gap-3">
                              <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                                 <Zap className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                              </div>
                              <h3 className="text-sm font-black uppercase italic tracking-wider">AI Intelligence</h3>
                           </div>
                           <div className="h-12 w-12 rounded-full border-2 border-white/10 flex items-center justify-center text-[10px] font-black text-[#00d09c]">{aiAnalysis.confidence_score}%</div>
                        </div>
                        <div className="mb-10 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Risk Prediction</span>
                           <h4 className="text-2xl font-black italic tracking-tight">{aiAnalysis.prediction}</h4>
                           <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mt-6">
                              <div className="h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]" style={{ width: `${aiAnalysis.confidence_score}%` }}></div>
                           </div>
                        </div>
                        <div className="space-y-5 mb-10">
                           <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Sentiment Factors (SHAP)</h4>
                           {aiAnalysis.risk_factors.map((f, i) => (
                              <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/2 border border-white/5 items-center">
                                 <div className={`h-2 w-2 rounded-full shadow-sm ${f.impact === 'Positive' ? 'bg-[#00d09c]' : 'bg-[#eb5b3c]'}`}></div>
                                 <p className="text-[11px] text-white/90 font-bold tracking-tight uppercase">{f.factor}</p>
                              </div>
                           ))}
                        </div>
                        <button className="w-full py-5 bg-[#00d09c] hover:bg-[#00b88a] rounded-3xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-slate-900/40">Launch Trade Signal</button>
                     </>
                   )}
                </div>
            </div>
          </>
        ) : (
          /* DISCOVERY HUB VIEW (Default) */
          <>
            <div className="flex-1 space-y-12">
              {/* Top Movers Today Section */}
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                 <div className="p-8 pb-4">
                    <h3 className="text-xl font-bold text-slate-800 mb-8 tracking-tight">Top movers today</h3>
                    <div className="flex flex-wrap items-center gap-3">
                       {['Gainers', 'Losers', 'Volume shockers'].map((tab) => (
                         <button 
                            key={tab}
                            onClick={() => setMoverTab(tab.toLowerCase().split(' ')[0])}
                            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all border ${
                               moverTab === tab.toLowerCase().split(' ')[0] 
                               ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                               : 'bg-white text-slate-500 border-slate-100 hover:border-slate-300'
                            }`}
                         >{tab}</button>
                       ))}
                       <div className="ml-auto">
                          <button className="px-6 py-2.5 rounded-full text-xs font-bold bg-white text-slate-500 border border-slate-100 flex items-center gap-2 hover:border-slate-300 transition-all">
                             NIFTY 100 <ArrowDownRight className="h-3 w-3" />
                          </button>
                       </div>
                    </div>
                 </div>

                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                          <tr className="border-b border-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em]">
                             <th className="px-8 py-4 font-bold border-r border-slate-50/50">Company</th>
                             <th className="px-8 py-4 text-center">Trend (1D)</th>
                             <th className="px-8 py-4 text-right">Market Price (1D)</th>
                             <th className="px-8 py-4 text-right">Volume</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-50/50">
                          {(moverTab === 'gainers' ? (movers?.gainers || []) : (movers?.losers || [])).map((stock) => {
                             const logoUrl = getStockLogo(stock?.symbol);
                             return (
                               <tr key={stock?.symbol || Math.random()} className="group hover:bg-slate-50/30 transition-all cursor-pointer">
                                  <td className="px-8 py-5">
                                     <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-50 flex items-center justify-center font-black text-[10px] text-slate-400 uppercase group-hover:bg-white group-hover:shadow-sm group-hover:text-slate-800 transition-all overflow-hidden border-b-2 border-slate-100 relative">
                                           {logoUrl ? (
                                             <img 
                                               src={logoUrl} 
                                               alt={stock?.symbol} 
                                               className="w-6 h-6 object-contain"
                                               onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = stock?.symbol?.charAt(0) || '?'; }}
                                             />
                                           ) : (
                                             stock?.symbol?.charAt(0) || '?'
                                           )}
                                        </div>
                                        <div>
                                           <h4 className="text-[13px] font-bold text-slate-800 tracking-tight group-hover:text-cyan-600">{stock?.symbol || 'Unknown'}</h4>
                                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.1em]">NSE INDIA</span>
                                        </div>
                                     </div>
                                  </td>
                                  <td className="px-8 py-5">
                                     <div className="flex justify-center scale-90 opacity-80 group-hover:opacity-100 group-hover:scale-100 transition-all">
                                        <Sparkline 
                                          data={getSparklineData((stock?.change || 0) >= 0)} 
                                          color={(stock?.change || 0) >= 0 ? BRAND_COLOR.gain : BRAND_COLOR.loss} 
                                        />
                                     </div>
                                  </td>
                                  <td className="px-8 py-5 text-right">
                                     <div className="text-[13px] font-bold text-slate-800 tracking-tight">
                                        ₹{stock?.price ? stock.price.toLocaleString(undefined, { minimumFractionDigits: 2 }) : '0.00'}
                                     </div>
                                     <div className={`text-[11px] font-bold mt-0.5 ${(stock?.change || 0) >= 0 ? 'text-[#00d09c]' : 'text-[#eb5b3c]'}`}>
                                        {(stock?.change || 0) >= 0 ? '+' : ''}{(stock?.change || 0).toFixed(2)}%
                                     </div>
                                  </td>
                                  <td className="px-8 py-5 text-right font-medium text-slate-400 text-[11px] tabular-nums">Real-time</td>
                               </tr>
                             );
                          })}
                       </tbody>
                    </table>
                 </div>
                 <div className="p-5 border-t border-slate-50 text-center">
                    <button className="text-[11px] font-bold text-[#00d09c] flex items-center gap-1 mx-auto hover:underline uppercase tracking-widest">See more <ChevronRight className="h-3.5 w-3.5" /></button>
                 </div>
              </div>

              {/* [NEW] Most Traded Stocks (Monthly) */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">Most Traded Stocks (Monthly)</h3>
                  <button className="text-[#00d09c] text-sm font-bold flex items-center gap-1 hover:underline">See more <ChevronRight className="h-4 w-4" /></button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                   {(mostTraded || []).slice(0, 4).map((stock) => (
                     <StockCard 
                        key={stock?.symbol} 
                        stock={{
                          symbol: stock?.symbol || 'UNKNOWN',
                          name: (stock?.symbol || '').split('.')[0],
                          price: (stock?.volume || 0).toLocaleString(),
                          change: "Volume",
                          pct: "",
                          up: true
                        }} 
                     />
                   ))}
                   {(mostTraded || []).length === 0 && Array(4).fill(0).map((_, i) => (
                      <div key={i} className="animate-pulse bg-slate-50 h-32 rounded-3xl"></div>
                   ))}
                </div>
              </div>

              {/* [NEW] Top Intraday Stocks */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">Top intraday stocks</h3>
                  <button className="text-[#00d09c] text-sm font-bold flex items-center gap-1 hover:underline uppercase tracking-wider">Intraday screener <ChevronRight className="h-4 w-4" /></button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                   {[
                     { symbol: 'GANESHA', name: 'Ganesha Ecosphere', price: '1,110.15', change: '87.95', pct: '8.60', up: true },
                     { symbol: 'RPSG', name: 'RPSG Ventures', price: '1,021.20', change: '74.35', pct: '7.85', up: true },
                     { symbol: 'LATENTVIEW', name: 'Latent View', price: '312.10', change: '50.90', pct: '19.49', up: true },
                     { symbol: 'VMART', name: 'V-Mart Retail', price: '544.90', change: '61.70', pct: '12.77', up: true },
                   ].map((stock) => <StockCard key={stock.symbol} stock={stock} />)}
                </div>
              </div>

              {/* [NEW] Sectors Trending Today */}
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden p-8">
                 <h3 className="text-xl font-bold text-slate-800 mb-8 tracking-tight">Sectors trending today</h3>
                 <div className="space-y-2">
                    <div className="grid grid-cols-12 text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-4 border-b border-slate-50 mb-4 px-4">
                       <div className="col-span-3">Sector</div>
                       <div className="col-span-6 text-center">Gainers / Losers</div>
                       <div className="col-span-3 text-right">1D Price Change</div>
                    </div>
                    {[
                      { name: "Leather", gainers: 3, losers: 1, change: 3.43 },
                      { name: "Footwear", gainers: 10, losers: 3, change: 2.57 },
                      { name: "Information Technology", gainers: 187, losers: 56, change: 2.37 },
                    ].map((sec) => (
                      <div key={sec.name} className="grid grid-cols-12 items-center py-5 px-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                         <div className="col-span-3 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:shadow-sm"><Layers2 className="h-5 w-5" /></div>
                            <span className="text-[13px] font-bold text-slate-700 tracking-tight">{sec.name}</span>
                         </div>
                         <div className="col-span-6 px-10">
                            <div className="flex items-center justify-between text-[9px] font-bold text-slate-400 mb-2 uppercase tracking-widest tabular-nums">
                               <span>{sec.gainers}</span>
                               <span>{sec.losers}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-100 rounded-full flex overflow-hidden border border-slate-200/50">
                               <div className="h-full bg-[#00d09c]" style={{ width: `${(sec.gainers / (sec.gainers + sec.losers)) * 100}%` }}></div>
                               <div className="h-full bg-[#eb5b3c]" style={{ width: `${(sec.losers / (sec.gainers + sec.losers)) * 100}%` }}></div>
                            </div>
                         </div>
                         <div className="col-span-3 text-right">
                            <span className="text-[13px] font-black text-[#00d09c]">+{sec.change}%</span>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>

            {/* Right Sidebar: Tools & Screens */}
            <div className="lg:w-[380px] shrink-0 space-y-10">
              {/* Products & Tools */}
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
                 <h3 className="text-xl font-bold text-slate-800 mb-8 tracking-tight">Products & Tools</h3>
                 <div className="space-y-1">
                    {[
                      { icon: Megaphone, name: "IPO", badge: "2 open", color: "text-[#12b7b6]" },
                      { icon: CreditCard, name: "Bonds", color: "text-emerald-500" },
                      { icon: PieChart, name: "ETFs", color: "text-purple-500" },
                      { icon: BarChart3, name: "Intraday Screener", color: "text-orange-500" },
                      { icon: Layers, name: "Stocks SIP", color: "text-blue-500" },
                      { icon: Compass, name: "MTF stocks", color: "text-indigo-500" },
                      { icon: Calendar, name: "Events calendar", color: "text-cyan-500" },
                      { icon: Filter, name: "All Stocks screener", color: "text-slate-400" },
                    ].map((tool) => (
                      <div key={tool.name} className="flex items-center justify-between py-4 group cursor-pointer border-b border-white hover:border-slate-50 transition-all">
                         <div className="flex items-center gap-4">
                            <div className={`p-4 rounded-3xl bg-slate-50 group-hover:bg-white border-b-2 border-slate-100 group-hover:shadow-md transition-all ${tool.color}`}>
                               <tool.icon className="h-5 w-5" />
                            </div>
                            <span className="text-[14px] font-bold text-slate-700 tracking-tight group-hover:text-slate-900">{tool.name}</span>
                         </div>
                         {tool.badge ? (
                           <span className="text-[10px] font-black text-[#00d09c] bg-[#00d09c]/10 px-3 py-1 rounded-full border border-[#00d09c]/20 uppercase tracking-widest">{tool.badge}</span>
                         ) : (
                           <ChevronRight className="h-4 w-4 text-slate-200 group-hover:text-slate-400 transition-all" />
                         )}
                      </div>
                    ))}
                 </div>
              </div>

              {/* [NEW] Trading Screens */}
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8">
                 <h3 className="text-xl font-bold text-slate-800 mb-8 tracking-tight">Trading Screens</h3>
                 <div className="space-y-6">
                    {[
                      { name: "Resistance breakouts", status: "Bullish", up: true, sym: "RELIANCE.NS" },
                      { name: "MACD above signal line", status: signals["TCS.NS"]?.macd_signal || "Processing", up: signals["TCS.NS"]?.macd_signal === 'bullish', sym: "TCS.NS" },
                      { name: "RSI overbought", status: signals["INFY.NS"]?.rsi_signal || "Checking", up: signals["INFY.NS"]?.rsi_signal === 'oversold', sym: "INFY.NS" },
                      { name: "RSI oversold", status: signals["HDFCBANK.NS"]?.rsi_signal || "Scanning", up: signals["HDFCBANK.NS"]?.rsi_signal === 'oversold', sym: "HDFCBANK.NS" },
                    ].map((screen) => (
                      <div key={screen.name} className="p-6 rounded-3xl border border-slate-50 hover:border-slate-100 hover:bg-slate-50/20 transition-all cursor-pointer group">
                        <div className="flex items-center justify-between mb-4">
                           <span className={`text-[10px] font-black px-2.5 py-1 rounded-md border uppercase tracking-[0.15em] ${screen.up ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
                             {screen.status}
                           </span>
                           <div className="w-16 h-8 opacity-40 group-hover:opacity-100 transition-opacity">
                              <Sparkline data={getSparklineData(screen.up)} color={screen.up ? BRAND_COLOR.gain : BRAND_COLOR.loss} />
                           </div>
                        </div>
                        <h4 className="text-[13px] font-bold text-slate-700 tracking-tight mb-4">{screen.name}</h4>
                        <div className="flex items-center justify-between mt-auto">
                           <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white uppercase italic">{screen.sym.charAt(0)}</div>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{screen.sym.split('.')[0]}</span>
                           </div>
                           <ChevronRight className="h-4 w-4 text-slate-300" />
                        </div>
                      </div>
                    ))}
                    <button className="w-full py-4 text-[#00d09c] text-[11px] font-bold uppercase tracking-[0.2em] hover:underline">Intraday screener &gt;</button>
                 </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
