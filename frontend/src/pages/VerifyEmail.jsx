import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import AuthCard from '../components/AuthCard';
import { MailCheck, ArrowLeft, Send } from 'lucide-react';

/**
 * VerifyEmail Screen
 * 
 * TEACHING POINTS:
 * 1. Visual Affirmation: Large icons and positive colors (blue) confirm that the previous step worked.
 * 2. Clear Next Steps: Explicitly tell the user what to do ("Check your inbox").
 * 3. Secondary Actions: The 'Resend' button should be visually distinct from the 'Back' action.
 */
export default function VerifyEmail() {
  return (
    <AuthLayout>
      <AuthCard>
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
            <MailCheck className="h-10 w-10 text-blue-600 drop-shadow-sm" />
          </div>
          
          <h2 className="text-xl font-bold text-slate-800">Check your email</h2>
          <p className="text-slate-500 text-sm mt-3 font-medium leading-relaxed">
            We've sent a verification link to your email address. 
            Please click the link to activate your account.
          </p>

          <div className="w-full space-y-4 mt-8">
            <button 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 hover:translate-y-[-2px] transition-all"
            >
              <Send className="h-4 w-4" /> Resend Email
            </button>
            
            <Link 
              to="/login" 
              className="w-full flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 font-bold py-2 text-sm transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Login
            </Link>
          </div>
        </div>
      </AuthCard>
    </AuthLayout>
  );
}
