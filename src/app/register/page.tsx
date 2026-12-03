'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  MapPin,
  GraduationCap,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  IndianRupee,
  Users,
} from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    city: '',
    state: 'Delhi',
    college: '',
    examFocus: 'Engineering / JEE',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const states = [
    'Delhi',
    'Maharashtra',
    'Karnataka',
    'Uttar Pradesh',
    'Tamil Nadu',
    'West Bengal',
    'Rajasthan',
    'Gujarat',
    'Haryana',
    'Bihar',
    'Madhya Pradesh',
    'Telangana',
    'Kerala',
    'Punjab',
    'Andhra Pradesh',
    'Odisha',
    'Assam',
    'Uttarakhand',
    'Jharkhand',
    'Other / All India',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreeTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy to continue.');
      return;
    }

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
    <div className="min-h-[85vh] bg-[#FDFBF7] py-6 sm:py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-white rounded-3xl border border-warmGray-border shadow-book overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* ==================== LEFT COLUMN (VALUE PROPOSITION & ARTWORK) ==================== */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#F2F9F5] via-[#EFF7F3] to-[#FAF8F4] p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-warmGray-border/70 relative">
          <div className="space-y-6">
            {/* Student Community Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3F2EB] text-forest border border-[#C6E4D6] text-xs font-semibold shadow-2xs">
              <Users className="w-3.5 h-3.5 text-forest" />
              <span>A Student Community</span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-black text-charcoal tracking-tight leading-[1.15]">
                A better way <br />
                to share <br />
                <span className="relative inline-block text-charcoal">
                  knowledge.
                  <span className="absolute bottom-1 left-0 w-full h-2.5 bg-[#CCEAD9]/70 -z-10 rounded"></span>
                </span>
              </h1>

              <p className="mt-3 text-xs sm:text-sm text-charcoal-400 leading-relaxed">
                Join thousands of students who are exchanging, borrowing, and sharing books to make education more affordable and accessible for everyone.
              </p>
            </div>

            {/* 3 Value Points */}
            <div className="space-y-4 pt-2">
              {/* Point 1 */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E1F2E8] text-forest flex items-center justify-center flex-shrink-0 mt-0.5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">
                    Exchange books with students
                  </h4>
                  <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                    Find peers, swap via barter, and give your books a longer life.
                  </p>
                </div>
              </div>

              {/* Point 2 */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E1F2E8] text-forest flex items-center justify-center flex-shrink-0 mt-0.5">
                  <IndianRupee className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">
                    Find affordable study materials
                  </h4>
                  <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                    Access textbooks and reference books at minimal cost.
                  </p>
                </div>
              </div>

              {/* Point 3 */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E1F2E8] text-forest flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-charcoal">
                    Build your campus learning circle
                  </h4>
                  <p className="text-[11px] text-charcoal-400 mt-0.5 leading-relaxed">
                    Connect with verified students from your college and nearby campuses.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Illustrated Book Stack */}
          <div className="pt-6 mt-6 flex justify-center items-end">
            <div className="relative w-full max-w-[260px]">
              <img
                src="/images/register-book-stack.svg"
                alt="Learn, Share, Grow, Together - Pustak Academic Book Stack"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* ==================== RIGHT COLUMN (REGISTRATION FORM) ==================== */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 flex flex-col justify-between">
          <div className="space-y-5">
            {/* Form Top Icon & Header */}
            <div className="text-center space-y-1">
              <div className="w-10 h-10 rounded-xl bg-forest text-white flex items-center justify-center mx-auto shadow-xs">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="font-serif font-black text-xl sm:text-2xl text-charcoal">
                Join the Pustak Community
              </h2>
              <p className="text-xs text-charcoal-400">
                Create your free student account to get started.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2 animate-fadeIn">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-1">
              {/* Row 1: Full Name & Email Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Aarav Sharma"
                      required
                      className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal placeholder-charcoal-400 focus:ring-2 focus:ring-forest focus:outline-none transition-all"
                    />
                    <User className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. aarav@college.edu"
                      required
                      className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal placeholder-charcoal-400 focus:ring-2 focus:ring-forest focus:outline-none transition-all"
                    />
                    <Mail className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Row 2: Password */}
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Password (min 8 characters)
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Create a strong password"
                    required
                    minLength={8}
                    className="w-full pl-9 pr-10 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal placeholder-charcoal-400 focus:ring-2 focus:ring-forest focus:outline-none transition-all"
                  />
                  <Lock className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-1 text-charcoal-400 hover:text-charcoal absolute right-2.5 top-2"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[10px] text-charcoal-400 mt-1">
                  At least 8 characters with a mix of letters, numbers and symbols.
                </p>
              </div>

              {/* Row 3: City & State */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    City
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. New Delhi"
                      required
                      className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal placeholder-charcoal-400 focus:ring-2 focus:ring-forest focus:outline-none transition-all"
                    />
                    <MapPin className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">
                    State
                  </label>
                  <div className="relative">
                    <select
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      required
                      className="w-full pl-9 pr-8 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none appearance-none cursor-pointer transition-all"
                    >
                      {states.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <MapPin className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
                    <div className="absolute right-3 top-3 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-charcoal-400 w-0 h-0" />
                  </div>
                </div>
              </div>

              {/* Row 4: College / University */}
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  College / University
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    placeholder="e.g. IIT Delhi, AIIMS, DU"
                    className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal placeholder-charcoal-400 focus:ring-2 focus:ring-forest focus:outline-none transition-all"
                  />
                  <GraduationCap className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
                </div>
              </div>

              {/* Row 5: Academic Focus */}
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">
                  Academic Focus
                </label>
                <div className="relative">
                  <select
                    value={formData.examFocus}
                    onChange={(e) => setFormData({ ...formData, examFocus: e.target.value })}
                    className="w-full pl-9 pr-8 py-2 bg-white border border-warmGray-border rounded-xl text-xs text-charcoal focus:ring-2 focus:ring-forest focus:outline-none appearance-none cursor-pointer transition-all"
                  >
                    <option value="Engineering / JEE">Engineering / JEE</option>
                    <option value="Medical / NEET">Medical / NEET</option>
                    <option value="UPSC / Civil Services">UPSC / Civil Services</option>
                    <option value="College Textbooks">College Textbooks</option>
                    <option value="Commerce & CA">Commerce &amp; CA</option>
                    <option value="Law / Judiciary">Law / Judiciary</option>
                    <option value="Literature & General">Literature &amp; General</option>
                  </select>
                  <BookOpen className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
                  <div className="absolute right-3 top-3 pointer-events-none border-l-4 border-r-4 border-t-4 border-transparent border-t-charcoal-400 w-0 h-0" />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 text-forest border-warmGray-border rounded focus:ring-forest accent-forest cursor-pointer"
                />
                <label htmlFor="agreeTerms" className="text-[11px] text-charcoal-400 cursor-pointer">
                  I agree to the{' '}
                  <Link href="/terms" className="text-forest underline hover:text-forest-600">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-forest underline hover:text-forest-600">
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-forest hover:bg-forest-600 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>{loading ? 'Creating Free Account...' : 'Create Free Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Privacy Care Box */}
            <div className="p-3 rounded-xl bg-[#F2F8F5] border border-[#D5EFE3] flex items-start gap-2.5 text-xs text-charcoal">
              <ShieldCheck className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-forest">
                  Your details are handled with care.
                </h4>
                <p className="text-[11px] text-charcoal-400 mt-0.5 leading-snug">
                  We only use your information to verify your student status and keep the community safe. Read our{' '}
                  <Link href="/privacy" className="text-forest underline hover:text-forest-600">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Already a member link */}
          <div className="pt-6 border-t border-warmGray-border/50 text-center">
            <p className="text-xs text-charcoal-400">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-forest hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
