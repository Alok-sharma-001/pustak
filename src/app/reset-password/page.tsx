'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-warmGray-border p-8 shadow-book space-y-6">
        <div>
          <Link href="/login" className="inline-flex items-center gap-1.5 text-xs text-charcoal-400 hover:text-forest mb-4">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Login</span>
          </Link>
          <h1 className="text-2xl font-serif font-black text-charcoal">Set New Password</h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Enter a strong new password with at least 6 characters.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
            {error}
          </div>
        )}

        {submitted ? (
          <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif font-bold text-base text-charcoal">Password Updated</h3>
            <p className="text-xs text-charcoal-500">
              Your password has been changed. You can now sign in with your new credentials.
            </p>
            <div className="pt-2">
              <Link
                href="/login"
                className="inline-block px-5 py-2 bg-forest text-white text-xs font-semibold rounded-xl"
              >
                Sign In Now
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">New Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
                <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">Confirm Password</label>
              <div className="relative">
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
                <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-forest text-white font-semibold rounded-xl text-xs hover:bg-forest-600 transition-colors shadow"
            >
              Update Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
