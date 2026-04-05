import React from 'react';

/**
 * AuthCard is the container for the login/register forms.
 * 
 * DESIGN PRINCIPLE:
 * Glassmorphism (backdrop-blur) combined with a very subtle border 
 * makes the card feel 'premium' and lightweight.
 */
export default function AuthCard({ children }) {
  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-8 sm:p-10 transition-all duration-500 hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)]">
      {children}
    </div>
  );
}
