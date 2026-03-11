import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scissors, Eye, EyeOff, Lock } from 'lucide-react';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      const res = await fetch(`${supabaseUrl}/functions/v1/admin-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${supabaseAnonKey}` },
        body: JSON.stringify({ username: form.username, password: form.password }),
      });
      const data = await res.json();
      if (data.success && data.token) {
        localStorage.setItem('hiros_admin_token', data.token);
        localStorage.setItem('hiros_admin_user', form.username);
        navigate('/admin/dashboard');
      } else {
        setError('Invalid username or password.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EF] yarn-pattern flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-[#3A2F2F] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Scissors size={24} className="text-[#F7F4EF] rotate-45" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#3A2F2F]">Admin Panel</h1>
          <p className="text-xs text-[#3A2F2F]/50 mt-1">Hiro's Crochet</p>
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#E9E1D8]/50">
          <div className="flex items-center gap-2 mb-6">
            <Lock size={16} className="text-[#B7C4B0]" />
            <h2 className="font-semibold text-[#3A2F2F]">Secure Login</h2>
          </div>
          {error && (
            <div className="mb-5 bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-xs text-red-600">{error}</p>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">Username</label>
              <input type="text" required autoComplete="username" value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))} placeholder="Enter username"
                className="w-full px-4 py-3 bg-[#F7F4EF] border border-[#E9E1D8] rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] transition-all" />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#3A2F2F] mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPw ? 'text' : 'password'} required autoComplete="current-password" value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="Enter password"
                  className="w-full px-4 py-3 pr-10 bg-[#F7F4EF] border border-[#E9E1D8] rounded-xl text-sm text-[#3A2F2F] placeholder-[#3A2F2F]/40 focus:outline-none focus:ring-2 focus:ring-[#B7C4B0]/40 focus:border-[#B7C4B0] transition-all" />
                <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3A2F2F]/40 hover:text-[#3A2F2F]">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#3A2F2F] text-[#F7F4EF] py-3.5 rounded-xl font-semibold text-sm hover:bg-[#B7C4B0] hover:text-[#3A2F2F] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed mt-2">
              {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Login to Admin'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
