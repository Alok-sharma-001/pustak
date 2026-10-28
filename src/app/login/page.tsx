'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, Lock, Mail, AlertCircle, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (fillEmail: string, fillPass: string) => {
    setEmail(fillEmail);
    setPassword(fillPass);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-warmGray-border p-8 shadow-book space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-forest text-white flex items-center justify-center mx-auto shadow-sm">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-serif font-black text-charcoal">Sign In to BookLoop</h1>
          <p className="text-xs text-charcoal-400">
            Access your library, barter proposals, and textbook rentals
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@college.edu"
                required
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
              <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-charcoal">Password</label>
              <Link href="/forgot-password" className="text-[11px] text-forest hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
              <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-3 pointer-events-none" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-forest text-white font-semibold rounded-xl text-xs hover:bg-forest-600 transition-colors shadow flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Development Quick Fill Options */}
        <div className="pt-2 border-t border-warmGray-border space-y-2">
          <p className="text-[11px] font-semibold text-charcoal-400 uppercase tracking-wider text-center">
            Demo Student Quick Fill:
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => handleQuickFill('priya.sharma@neet.in', 'Priya@123')}
              className="p-2 text-left bg-ivory rounded-lg border border-warmGray-border hover:bg-warmGray/40 truncate"
            >
              <strong className="block text-forest">Priya Sharma</strong>
              <span className="text-charcoal-400">NEET Aspirant</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('rohit.verma@iitb.ac.in', 'Rohit@123')}
              className="p-2 text-left bg-ivory rounded-lg border border-warmGray-border hover:bg-warmGray/40 truncate"
            >
              <strong className="block text-terracotta">Rohit Verma</strong>
              <span className="text-charcoal-400">JEE Aspirant</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => handleQuickFill('admin@bookloop.in', 'Admin@123')}
            className="w-full p-1.5 text-center bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-[11px] font-medium hover:bg-amber-100"
          >
            Quick Fill: Administrator (Ramesh Sharma)
          </button>
        </div>

        <p className="text-center text-xs text-charcoal-400">
          Don&apos;t have an account yet?{' '}
          <Link href="/register" className="font-semibold text-forest hover:underline">
            Register free
          </Link>
        </p>
      </div>
    </div>
  );
}
