import React, { useState } from 'react';
import { Mail, Lock, User, Phone, X, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        onClose();
      } else {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: {
            data: {
              full_name: fullName,
              mobile: mobile,
            }
          }
        });
        if (error) throw error;
        alert("Registration successful! Please check your email for verification.");
        onClose();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = async (provider) => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({ provider });
      if (error) throw error;
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden p-8 animate-in fade-in zoom-in-95 duration-200">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="h-5 w-5 text-slate-500" />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">{isLogin ? 'Welcome Back' : 'Register'}</h2>
          <p className="text-sm text-slate-500 mt-2">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={() => { setIsLogin(!isLogin); setError(null); }} className="text-blue-600 font-bold hover:underline">
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm flex items-start gap-2">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-800"
                />
                <User className="absolute right-4 top-3.5 h-5 w-5 text-slate-400" />
              </div>
              
              <div className="relative">
                <input 
                  type="tel" 
                  placeholder="Mobile no." 
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-800"
                />
                <Phone className="absolute right-4 top-3.5 h-5 w-5 text-slate-400" />
              </div>
            </>
          )}

          <div className="relative">
            <input 
              type="email" 
              placeholder="Email Address" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-800"
            />
            <Mail className="absolute right-4 top-3.5 h-5 w-5 text-slate-400" />
          </div>

          <div className="relative">
            <input 
              type="password" 
              placeholder="Password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-4 pr-10 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-800"
            />
            <Lock className="absolute right-4 top-3.5 h-5 w-5 text-slate-400" />
          </div>

          {!isLogin && (
            <div className="flex items-center gap-2 pt-2 pb-2">
              <input type="checkbox" required id="terms" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer" />
              <label htmlFor="terms" className="text-sm font-medium text-slate-600 cursor-pointer">
                I Agree To the terms
              </label>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#7dd3fc] hover:bg-[#38bdf8] text-white font-bold tracking-wide rounded-xl py-3.5 transition-colors shadow-sm disabled:opacity-70 flex justify-center items-center"
          >
            {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : (isLogin ? 'Log In' : 'Register')}
          </button>
        </form>

        <div className="mt-8 relative flex items-center justify-center">
           <hr className="w-full border-t border-slate-200" />
           <span className="absolute bg-white px-4 text-[12px] font-bold text-slate-400 uppercase tracking-widest">Or continue with</span>
        </div>

        <div className="mt-6 flex justify-center gap-6">
           <button onClick={() => handleOAuthLogin('google')} type="button" className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:shadow-md transition-all shadow-sm">
             <svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
           </button>
           <button onClick={() => handleOAuthLogin('apple')} type="button" className="w-12 h-12 rounded-full bg-slate-900 border border-slate-900 flex items-center justify-center hover:bg-slate-800 hover:shadow-md transition-all shadow-sm text-white">
             <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.34-.85 3.73-.84 1.43.05 2.63.7 3.32 1.67-3.07 1.83-2.6 5.8 0 7.4-1.12 1.6-1.57 2.34-2.13 3.94zM12.03 7.25c-.15-2.53 2.05-4.46 4.35-4.66.42 2.5-2.14 4.8-4.35 4.66z"/></svg>
           </button>
           <button onClick={() => handleOAuthLogin('facebook')} type="button" className="w-12 h-12 rounded-full bg-[#1877F2] border border-[#1877F2] flex items-center justify-center hover:bg-[#1865c9] hover:shadow-md transition-all shadow-sm text-white">
             <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M23.998 12c0-6.628-5.372-12-11.999-12C5.372 0 0 5.372 0 12c0 5.988 4.388 10.954 10.124 11.854V15.47H7.078V12h3.046V9.356c0-3.008 1.792-4.669 4.532-4.669 1.313 0 2.686.234 2.686.234v2.953H15.83c-1.49 0-1.955.925-1.955 1.874V12h3.328l-.532 3.47h-2.796v8.384c5.736-.9 10.124-5.866 10.124-11.854z"/></svg>
           </button>
        </div>
      </div>
    </div>
  );
}
