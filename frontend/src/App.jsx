import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Trading from './pages/Trading';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* Dashboard Routes (Protected) */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="portfolio" element={<div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">Portfolio View (Under Construction)</div>} />
          <Route path="trading" element={<Trading />} />
          <Route path="settings" element={<div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">Account Settings (Under Construction)</div>} />
          <Route path="mutual-funds" element={<div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">Mutual Funds (Under Construction)</div>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
