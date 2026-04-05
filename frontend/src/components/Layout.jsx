import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, PieChart, TrendingUp, Settings, FileText, Bell, 
  BarChart2, Star, CreditCard, User, Search, LogOut
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import GlobalSearch from './GlobalSearch';
import MarketStrip from './MarketStrip';

const sidebarLinks = [
  { name: 'Dashboard', path: '/', icon: Home },
  { name: 'Portfolio', path: '/portfolio', icon: PieChart },
  { name: 'Trading', path: '/trading', icon: TrendingUp },
  { name: 'Account Settings', path: '/settings', icon: Settings },
  { name: 'Blogs', path: '/blogs', icon: FileText },
  { name: 'Notifications', path: '/notifications', icon: Bell },
];

const bottomNavLinks = [
  { name: 'Stocks', path: '/trading', icon: BarChart2 },
  { name: 'Watchlist', path: '/watchlist', icon: Star },
  { name: 'Mutual funds', path: '/mutual-funds', icon: PieChart },
  { name: 'Pay', path: '/pay', icon: CreditCard },
  { name: 'Profile', path: '/settings', icon: User },
];

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-[var(--color-background)]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 bg-white shadow-[2px_0_8px_-4px_rgba(0,0,0,0.1)] z-10 font-outfit">
        <div className="p-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
              AIQuant
            </span>
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto mt-2">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 font-medium shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {link.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-6 border-t border-slate-100">
          {user ? (
            <button 
              onClick={handleLogout} 
              className="flex items-center gap-3 text-slate-500 hover:text-rose-600 transition-colors w-full text-left p-2 rounded-lg hover:bg-rose-50"
            >
               <LogOut className="h-5 w-5" />
               <span className="font-bold text-sm">Log out</span>
            </button>
          ) : (
            <Link 
              to="/login" 
              className="flex items-center gap-3 text-blue-600 hover:bg-blue-50 transition-colors w-full text-left p-2 rounded-lg font-bold text-sm"
            >
               <User className="h-5 w-5" />
               <span>Sign In</span>
            </Link>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 sticky top-0 z-20">
           <h1 className="text-xl font-bold flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1 rounded-md">
              <TrendingUp className="h-4 w-4" />
            </div>
            <span className="text-slate-800">AIQuant</span>
          </h1>
          <button className="relative">
            <Bell className="h-5 w-5 text-slate-600" />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
          </button>
        </header>

        {/* Desktop Header */}
        <header className="hidden md:flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200 sticky top-0 z-40 font-outfit">
          <div className="flex-1">
             <GlobalSearch />
          </div>
          <div className="flex items-center gap-5 ml-8">
             <div className="flex items-center gap-2 text-[11px] font-black tracking-widest text-slate-400 bg-slate-50 px-4 py-2 rounded-full border border-slate-200 uppercase">
               <span>{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
             </div>
             <button className="p-2.5 rounded-xl hover:bg-slate-100 relative transition-colors bg-white border border-slate-200 shadow-sm group">
               <Bell className="h-4 w-4 text-slate-600 group-hover:text-blue-600" />
               <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
             </button>
             <div className="flex items-center gap-3 cursor-pointer pl-4 border-l border-slate-200" onClick={() => !user && navigate('/login')}>
               <img src={`https://ui-avatars.com/api/?name=${user?.user_metadata?.full_name || user?.email || 'Guest'}&background=eff6ff&color=2563eb`} className="h-9 w-9 rounded-xl border border-slate-200" alt="Profile" />
               <div className="flex flex-col">
                 <span className="text-sm font-bold text-slate-800 leading-tight">
                   {user ? (user.user_metadata?.full_name || user.email.split('@')[0]) : 'Guest User'}
                 </span>
                 <span className="text-[10px] text-blue-600 uppercase font-black tracking-tighter">{user ? 'PRO MEMBER' : 'Sign In'}</span>
               </div>
             </div>
          </div>
        </header>

        {/* Market Indices Strip */}
        <MarketStrip />

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8 bg-[#f8fafc]">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-200 flex justify-around items-center px-1 z-50 pb-safe pt-1 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        {bottomNavLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex flex-col items-center p-2 min-w-[64px] transition-colors ${
                isActive ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon className={`h-[22px] w-[22px] mb-1 transition-all ${isActive ? 'stroke-[2.5px] drop-shadow-sm' : 'stroke-2'}`} />
              <span className={`text-[10px] ${isActive ? 'font-semibold' : 'font-medium'}`}>{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
