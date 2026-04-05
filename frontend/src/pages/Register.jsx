import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import AuthLayout from '../components/AuthLayout';
import AuthCard from '../components/AuthCard';
import { User, Mail, Phone, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

/**
 * Register Page
 * 
 * TEACHING POINTS:
 * 1. Metadata: Supabase allows storing extra info (Name, Phone) in 'user_metadata' during signup.
 * 2. Form Spacing: Balanced whitespace between fields reduces cognitive load for the user.
 * 3. Validation Feedback: Using consistent colors (blue for focus, rose for error) creates a predictable UI.
 */
export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          full_name: formData.fullName,
          phone_number: formData.phone,
        }
      }
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      // If email confirmation is enabled, redirect to verify screen
      if (data?.user?.identities?.length === 0) {
        setError('This email is already registered.');
        setLoading(false);
      } else {
        navigate('/verify-email');
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AuthLayout>
      <AuthCard>
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-800">Create Account</h2>
          <p className="text-slate-500 text-sm mt-1 font-medium">Join AIQuant Intelligence platform</p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 text-sm font-semibold flex items-center gap-3">
            <AlertCircle className="h-4 w-4" />
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Full Name</label>
            <div className="group relative flex items-center transition-all">
              <User className="absolute left-4 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                name="fullName"
                type="text" 
                required 
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-3 pl-11 pr-4 text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Email Address</label>
            <div className="group relative flex items-center transition-all">
              <Mail className="absolute left-4 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                name="email"
                type="email" 
                required 
                placeholder="name@company.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-3 pl-11 pr-4 text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Phone Number</label>
            <div className="group relative flex items-center transition-all">
              <Phone className="absolute left-4 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                name="phone"
                type="tel" 
                required 
                placeholder="+91 99999 99999"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-3 pl-11 pr-4 text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-1">Password</label>
            <div className="group relative flex items-center transition-all">
              <Lock className="absolute left-4 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                name="password"
                type="password" 
                required 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-3 pl-11 pr-4 text-sm font-bold text-slate-700 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all disabled:bg-blue-300 disabled:shadow-none mt-2"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Create Account <ArrowRight className="h-4 w-4" /></>}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-100 pt-6">
          <p className="text-slate-500 text-sm font-medium">
            Already have an account? {' '}
            <Link to="/login" className="text-blue-600 font-bold hover:underline">Log in</Link>
          </p>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
