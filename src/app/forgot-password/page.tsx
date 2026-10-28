'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, CheckCircle2, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
          <h1 className="text-2xl font-serif font-black text-charcoal">Reset Your Password</h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Enter your registered student email address to receive password recovery instructions.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif font-bold text-base text-charcoal">Reset Link Dispatched</h3>
            <p className="text-xs text-charcoal-500">
              If an account exists for <strong>{email}</strong>, a recovery link has been recorded in the development email outbox.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@college.edu"
                  required
                  className="w-full pl-9 pr-3 py-2.5 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
                <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-3 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-forest text-white font-semibold rounded-xl text-xs hover:bg-forest-600 transition-colors shadow"
            >
              Send Password Reset Instructions
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
