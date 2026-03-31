import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  Home, PieChart, TrendingUp, Settings, FileText, Bell, 
  BarChart2, Star, CreditCard, User, Search
} from 'lucide-react';
import AuthModal from './AuthModal';
import { useAuth } from '../contexts/AuthContext';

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
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <div className="flex h-screen bg-[var(--color-background)]">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 bg-white shadow-[2px_0_8px_-4px_rgba(0,0,0,0.1)] z-10">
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
        <div className="p-6 border-t border-slate-100 flex items-center justify-between text-slate-500">
          {user ? (
            <button onClick={() => signOut()} className="flex items-center gap-3 hover:text-slate-800 transition-colors w-full text-left">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
               <span className="font-medium">Log out</span>
            </button>
          ) : (
            <button onClick={() => setIsAuthOpen(true)} className="flex items-center gap-3 hover:text-slate-800 transition-colors w-full text-left">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
               <span className="font-medium">Sign in / Register</span>
            </button>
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
        <header className="hidden md:flex items-center justify-between px-8 py-4 bg-white/60 backdrop-blur-md border-b border-slate-200 sticky top-0 z-20">
          <div className="flex-1 max-w-xl">
             <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Search stocks, mutual funds..." 
                  className="w-full pl-11 pr-4 py-2.5 rounded-full border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm group-hover:border-blue-300"
                />
                <div className="absolute left-4 top-3 text-slate-400">
                  <Search className="h-5 w-5" />
                </div>
             </div>
          </div>
          <div className="flex items-center gap-5">
             <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
               <span>{new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
             </div>
             <button className="p-2.5 rounded-full hover:bg-slate-100 relative transition-colors bg-white border border-slate-200 shadow-sm">
               <Bell className="h-4 w-4 text-slate-600" />
               <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white"></span>
             </button>
             <div className="flex items-center gap-3 cursor-pointer pl-2 border-l border-slate-200" onClick={() => !user && setIsAuthOpen(true)}>
               <img src={`https://ui-avatars.com/api/?name=${user?.user_metadata?.full_name || user?.email || 'Guest'}&background=eff6ff&color=2563eb`} className="h-9 w-9 rounded-full border border-slate-200" alt="Profile" />
               <div className="flex flex-col">
                 <span className="text-sm font-semibold text-slate-800 leading-tight">
                   {user ? (user.user_metadata?.full_name || user.email.split('@')[0]) : 'Guest User'}
                 </span>
                 <span className="text-[11px] text-slate-500">{user ? 'PRO' : 'Sign In'}</span>
               </div>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8 bg-[#f8fafc]">
          <Outlet />
        </div>
      </main>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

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
