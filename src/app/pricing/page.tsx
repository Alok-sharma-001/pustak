'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  GraduationCap,
  Users,
  Check,
  CheckCircle2,
  ArrowRight,
  Info,
  Repeat,
  ShieldCheck,
  Plus,
  Minus,
  PlayCircle,
} from 'lucide-react';

export default function PricingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const comparisonRows = [
    {
      feature: 'Book discovery (search & browse)',
      free: true,
      plus: true,
      clubs: true,
    },
    {
      feature: 'Active barter listings',
      free: 'Up to 5',
      plus: 'More listings',
      clubs: 'Bulk listings',
    },
    {
      feature: 'Reciprocal matching',
      free: true,
      plus: true,
      clubs: true,
    },
    {
      feature: 'In-app messaging',
      free: true,
      plus: true,
      clubs: true,
    },
    {
      feature: 'Priority alerts',
      free: false,
      plus: true,
      clubs: true,
    },
    {
      feature: 'Verified student profile',
      free: false,
      plus: true,
      clubs: true,
    },
    {
      feature: 'Bulk uploads (CSV)',
      free: false,
      plus: false,
      clubs: true,
    },
    {
      feature: 'Shared library & member management',
      free: false,
      plus: false,
      clubs: true,
    },
    {
      feature: 'Community support',
      free: false,
      plus: false,
      clubs: true,
    },
  ];

  const faqs = [
    {
      q: 'Is Pustak free to use?',
      a: 'Yes, Pustak is free for all core student operations. You can search books, list items from your collection, and swap books via physical peer barter without paying any subscription fees or listing charges.',
    },
    {
      q: 'When will paid plans launch?',
      a: 'Optional paid plans (Student Plus and Campus & Clubs) are currently in preview. They will launch only after thorough community feedback. Core peer barter and discovery will always remain free forever.',
    },
    {
      q: 'Do I need a membership to barter books?',
      a: 'Absolutely not! Peer-to-peer barter is and will always remain 100% free with zero commission. Any verified student can list their books and initiate reciprocal zero-cash exchanges.',
    },
    {
      q: 'Can I cancel a membership anytime?',
      a: 'Yes. Once paid plans are active, memberships can be cancelled anytime with a single click from your account settings with zero cancellation fees or lock-ins.',
    },
  ];

  return (
    <div className="space-y-12 pb-16 bg-[#FDFBF7]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FAF8F2] to-[#FDFBF7] border-b border-warmGray-border/70 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[11px] font-bold text-forest uppercase tracking-widest block">
            AFFORDABLE EDUCATION
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-black text-charcoal tracking-tight leading-tight">
            More Books. <span className="text-forest italic font-normal">Less Cost.</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-charcoal-400 max-w-2xl mx-auto leading-relaxed">
            Everything you need to discover, exchange, and share books—without making learning expensive.
          </p>

          {/* 3 Value Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 text-xs">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-warmGray-border/80 text-charcoal shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-forest" />
              <span className="font-medium text-xs">No fee to browse</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-warmGray-border/80 text-charcoal shadow-2xs">
              <Repeat className="w-3.5 h-3.5 text-forest" />
              <span className="font-medium text-xs">Free peer barter</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-warmGray-border/80 text-charcoal shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-forest" />
              <span className="font-medium text-xs">No hidden charges</span>
            </div>
          </div>

          {/* Transparent Pricing Notice Banner */}
          <div className="pt-4 max-w-3xl mx-auto">
            <div className="p-3.5 sm:p-4 rounded-xl bg-[#FFF9EE] border border-[#FDE1A8] text-left flex items-start gap-3 shadow-2xs">
              <div className="w-5 h-5 rounded-full bg-[#FCE8BD] text-[#C76700] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Info className="w-3.5 h-3.5 text-[#C76700]" />
              </div>
              <p className="text-xs text-[#8F4806] leading-relaxed">
                <strong className="text-[#803E00] font-bold">Transparent pricing:</strong> Core discovery and peer-to-peer book barter remain free. Optional memberships will launch only when ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRICING PLANS (3 CARDS GRID) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: Student Free */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-warmGray-border shadow-xs flex flex-col justify-between hover:shadow-book transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-forest uppercase tracking-wider block">
                    FREE FOREVER
                  </span>
                  <h3 className="font-serif font-black text-xl text-charcoal mt-1">
                    Student Free
                  </h3>
                  <p className="text-xs text-charcoal-400 mt-0.5">
                    For every student
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-forest flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
              </div>

              {/* Price */}
              <div className="pt-2">
                <span className="font-serif font-black text-3xl sm:text-4xl text-charcoal">₹0</span>
                <span className="text-xs text-charcoal-400 font-medium"> / forever</span>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-2.5 pt-4 border-t border-warmGray-border/60 text-xs text-charcoal">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Browse all books</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Create up to 5 active barter listings</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Reciprocal barter matching</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>In-app messaging with other students</span>
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <div className="pt-6">
              <Link
                href="/register"
                className="w-full py-2.5 px-4 rounded-full bg-forest hover:bg-forest-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Student Plus (MOST POPULAR) */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-forest shadow-book-lg flex flex-col justify-between relative hover:shadow-xl transition-shadow">
            {/* Most Popular Badge on Top Border */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E25D50] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-2xs">
              MOST POPULAR
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-forest uppercase tracking-wider block">
                    SEMESTER PREP
                  </span>
                  <h3 className="font-serif font-black text-xl text-charcoal mt-1">
                    Student Plus
                  </h3>
                  <p className="text-xs text-charcoal-400 mt-0.5">
                    For students who exchange often
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-forest flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
              </div>

              {/* Price */}
              <div className="pt-2">
                <span className="font-serif font-black text-3xl sm:text-4xl text-charcoal">₹49</span>
                <span className="text-xs text-charcoal-400 font-medium"> / month</span>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-2.5 pt-4 border-t border-warmGray-border/60 text-xs text-charcoal">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Everything in Student Free</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>More active listings</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Priority barter alerts</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Verified student profile badge</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Early access to new features</span>
                </li>
              </ul>
            </div>

            {/* Action Button: Coming Soon */}
            <div className="pt-6">
              <button
                disabled
                className="w-full py-2.5 px-4 rounded-full bg-[#EBE5DB] text-charcoal-400 font-semibold text-xs text-center cursor-not-allowed transition-colors"
              >
                Coming Soon
              </button>
            </div>
          </div>

          {/* Card 3: Campus & Clubs */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-warmGray-border shadow-xs flex flex-col justify-between hover:shadow-book transition-shadow">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-forest uppercase tracking-wider block">
                    FOR GROUPS
                  </span>
                  <h3 className="font-serif font-black text-xl text-charcoal mt-1">
                    Campus &amp; Clubs
                  </h3>
                  <p className="text-xs text-charcoal-400 mt-0.5">
                    For clubs and shared libraries
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-forest flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5" />
                </div>
              </div>

              {/* Price */}
              <div className="pt-2">
                <span className="font-serif font-black text-3xl sm:text-4xl text-charcoal">₹99</span>
                <span className="text-xs text-charcoal-400 font-medium"> / month</span>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-2.5 pt-4 border-t border-warmGray-border/60 text-xs text-charcoal">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Everything in Student Plus</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Bulk book upload via CSV</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Shared club library and inventory</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Member management tools</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                  <span>Community support</span>
                </li>
              </ul>
            </div>

            {/* Action Button: Coming Soon */}
            <div className="pt-6">
              <button
                disabled
                className="w-full py-2.5 px-4 rounded-full bg-[#EBE5DB] text-charcoal-400 font-semibold text-xs text-center cursor-not-allowed transition-colors"
              >
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPARE PLANS AT A GLANCE (TABLE) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warmGray-border shadow-xs space-y-5">
          <div>
            <h2 className="font-serif font-black text-xl sm:text-2xl text-charcoal">
              Compare plans at a glance
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              See what&apos;s included in each plan.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-[#F0F8F4] border-b border-warmGray-border text-forest">
                  <th className="py-3 px-4 font-bold rounded-l-xl">Feature</th>
                  <th className="py-3 px-4 font-bold text-center">Student Free</th>
                  <th className="py-3 px-4 font-bold text-center">Student Plus</th>
                  <th className="py-3 px-4 font-bold text-center rounded-r-xl">Campus &amp; Clubs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-warmGray-border/50 text-charcoal">
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="hover:bg-ivory/50 transition-colors">
                    <td className="py-3 px-4 font-medium text-charcoal">{row.feature}</td>

                    {/* Free */}
                    <td className="py-3 px-4 text-center">
                      {typeof row.free === 'boolean' ? (
                        row.free ? (
                          <Check className="w-4 h-4 text-forest mx-auto" />
                        ) : (
                          <span className="text-charcoal-300 font-medium">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-charcoal">{row.free}</span>
                      )}
                    </td>

                    {/* Plus */}
                    <td className="py-3 px-4 text-center">
                      {typeof row.plus === 'boolean' ? (
                        row.plus ? (
                          <Check className="w-4 h-4 text-forest mx-auto" />
                        ) : (
                          <span className="text-charcoal-300 font-medium">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-charcoal">{row.plus}</span>
                      )}
                    </td>

                    {/* Clubs */}
                    <td className="py-3 px-4 text-center">
                      {typeof row.clubs === 'boolean' ? (
                        row.clubs ? (
                          <Check className="w-4 h-4 text-forest mx-auto" />
                        ) : (
                          <span className="text-charcoal-300 font-medium">—</span>
                        )
                      ) : (
                        <span className="font-semibold text-charcoal">{row.clubs}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. LEARNING SHOULD NEVER BE PAYWALLED BANNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EAF7F2] border border-[#CEEBD9] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs relative overflow-hidden">
          {/* Left: Book Stack Illustration */}
          <div className="flex items-center gap-5">
            <div className="w-24 sm:w-28 flex-shrink-0 flex items-center justify-center">
              <img
                src="/images/plans-paywalled-books.svg"
                alt="Read, Share, Learn, Together - Pustak Book Stack"
                className="w-full h-auto object-contain max-h-[95px]"
              />
            </div>

            <div className="space-y-1">
              <h2 className="font-serif font-black text-lg sm:text-xl md:text-2xl text-charcoal">
                Learning should never be paywalled.
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-400 max-w-lg leading-relaxed">
                Explore books and connect with students for free. Paid memberships are optional and will be introduced transparently.
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0 z-10">
            <Link
              href="/explore"
              className="px-5 py-2.5 rounded-full bg-forest hover:bg-forest-600 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>Explore Books</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/how-it-works"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-ivory text-charcoal border border-warmGray-border text-xs font-semibold shadow-2xs transition-colors flex items-center gap-1.5"
            >
              <PlayCircle className="w-3.5 h-3.5 text-forest" />
              <span>How Pustak Works</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              Quick answers about Pustak plans and pricing.
            </p>
          </div>
          <Link
            href="/safety"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-warmGray-border bg-white hover:bg-ivory text-charcoal flex items-center gap-1 transition-colors"
          >
            <span>View All FAQs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 2-Column Accordion Grid (2x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {faqs.map((faq, index) => {
            const isOpen = expandedFaq === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-warmGray-border/80 overflow-hidden shadow-2xs transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-ivory/50 transition-colors"
                >
                  <span className="font-serif font-bold text-xs sm:text-sm text-charcoal leading-snug">
                    {faq.q}
                  </span>
                  <div className="w-6 h-6 rounded-full border border-warmGray-border flex items-center justify-center text-charcoal-400 flex-shrink-0">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-charcoal-400 leading-relaxed border-t border-warmGray-border/40 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
