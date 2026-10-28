'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, User, Mail, Lock, MapPin, GraduationCap, AlertCircle, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    city: '',
    state: '',
    pincode: '',
    college: '',
    examFocus: 'College / Degree',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-warmGray-border p-8 shadow-book space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-forest text-white flex items-center justify-center mx-auto shadow-sm">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-serif font-black text-charcoal">Join the BookLoop Community</h1>
          <p className="text-xs text-charcoal-400">
            Share books, swap via barter, and access affordable learning materials
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Aarav Sharma"
                  required
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
                <User className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="aarav@college.edu"
                  required
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
                <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-charcoal mb-1">Password (min 6 characters)</label>
            <div className="relative">
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                required
                minLength={6}
                className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
              <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">City</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="e.g. New Delhi"
                  required
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
                <MapPin className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">State</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                placeholder="e.g. Delhi"
                required
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">College / University</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.college}
                  onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                  placeholder="e.g. IIT Delhi, AIIMS, DU"
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
                <GraduationCap className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">Exam / Academic Focus</label>
              <select
                value={formData.examFocus}
                onChange={(e) => setFormData({ ...formData, examFocus: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              >
                <option value="Medical / NEET">Medical / NEET</option>
                <option value="Engineering / JEE">Engineering / JEE</option>
                <option value="UPSC / Civil Services">UPSC / Civil Services</option>
                <option value="SSC / Bank Exams">SSC / Banking Exams</option>
                <option value="College / Degree">College / B.Tech / B.Com</option>
                <option value="Literature & General">Literature & General Reading</option>
              </select>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-forest text-white font-semibold rounded-xl text-xs hover:bg-forest-600 transition-colors shadow flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Creating Account...' : 'Complete Registration'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <p className="text-center text-xs text-charcoal-400">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-forest hover:underline">
            Sign In here
          </Link>
        </p>
      </div>
    </div>
  );
}
