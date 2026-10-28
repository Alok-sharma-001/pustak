import React from 'react';
import Link from 'next/link';
import { Repeat, Clock, ShoppingBag, Heart, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-forest uppercase tracking-wider block">
          Platform Architecture & Guidelines
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-charcoal leading-tight">
          How BookLoop Works
        </h1>
        <p className="text-base text-charcoal-400 leading-relaxed">
          BookLoop combines physical textbook barter, semester rental with deposit protection, second-hand resale, and donation into one student community network.
        </p>
      </div>

      {/* 1. Barter */}
      <section className="bg-white rounded-3xl p-8 border border-warmGray-border shadow-book space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-terracotta-50 text-terracotta rounded-xl">
            <Repeat className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-terracotta uppercase">Workflows</span>
            <h2 className="text-2xl font-serif font-bold text-charcoal">1. Physical Book Barter (Zero-Cash Swap)</h2>
          </div>
        </div>

        <p className="text-sm text-charcoal-500 leading-relaxed">
          BookLoop uses a deterministic matching engine that searches your wishlist against books offered by other students.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-terracotta block mb-1">Step 1: List Offerings</span>
            <p className="text-charcoal-400">Add the textbooks you finished to your library and enable &quot;Available for Exchange&quot;.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-terracotta block mb-1">Step 2: Add Wanted Books</span>
            <p className="text-charcoal-400">Add titles or ISBNs of the books you need next. Our matching engine detects reciprocal swaps.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-terracotta block mb-1">Step 3: Send Proposal</span>
            <p className="text-charcoal-400">Pair your book with theirs and suggest a campus library or courier exchange.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-terracotta block mb-1">Step 4: Confirm Handover</span>
            <p className="text-charcoal-400">Both parties inspect the physical condition and mark the exchange completed in app.</p>
          </div>
        </div>
      </section>

      {/* 2. Rentals */}
      <section className="bg-white rounded-3xl p-8 border border-warmGray-border shadow-book space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-forest-50 text-forest rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-forest uppercase">Workflows</span>
            <h2 className="text-2xl font-serif font-bold text-charcoal">2. Textbook Rentals with Honest Escrow</h2>
          </div>
        </div>

        <p className="text-sm text-charcoal-500 leading-relaxed">
          Rent expensive reference manuals for 14, 30, or 90 days. Every rental includes a clearly calculated daily rate, refundable deposit, and 5% platform maintenance fee.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-forest block mb-1">Transparent Calculations</span>
            <p className="text-charcoal-400">No hidden deductions. Your refundable deposit is clearly stated before you proceed to payment.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-forest block mb-1">Concurrency Protection</span>
            <p className="text-charcoal-400">Once booked, that specific copy is reserved to prevent conflicting overlapping requests.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-forest block mb-1">Prompt Deposit Settlement</span>
            <p className="text-charcoal-400">Return the book on schedule in good condition and the deposit is returned directly to you.</p>
          </div>
        </div>
      </section>

      {/* 3. Buy & Sell */}
      <section className="bg-white rounded-3xl p-8 border border-warmGray-border shadow-book space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-700 rounded-xl">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-blue-700 uppercase">Workflows</span>
            <h2 className="text-2xl font-serif font-bold text-charcoal">3. Second-Hand Buy & Sell</h2>
          </div>
        </div>

        <p className="text-sm text-charcoal-500 leading-relaxed">
          Sell your degree textbooks directly to juniors at fair rates. Funds are safeguarded until the buyer receives and checks the copy.
        </p>
      </section>

      <div className="text-center pt-4">
        <Link
          href="/register"
          className="inline-block px-8 py-3.5 bg-forest text-white font-semibold rounded-xl text-sm hover:bg-forest-600 transition-colors shadow-book"
        >
          Create Free Account & Start Sharing
        </Link>
      </div>
    </div>
  );
}
