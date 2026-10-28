import React from 'react';
import Link from 'next/link';
import {
  Repeat,
  Clock,
  ShoppingBag,
  Heart,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Sparkles,
  MapPin,
  Scale,
  UserCheck,
  HelpCircle,
  AlertCircle,
  FileText,
  Truck,
  RotateCcw,
} from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-50 border border-forest-200 text-xs font-semibold text-forest">
          <Sparkles className="w-3.5 h-3.5 text-forest" />
          <span>Platform Architecture & Complete User Guide</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-charcoal leading-tight">
          How Pustak Works
        </h1>
        <p className="text-base sm:text-lg text-charcoal-400 leading-relaxed">
          India&apos;s community-driven academic circulation network. Designed for college students, medical aspirants (NEET), engineering students (JEE), UPSC candidates, and lifelong learners to circulate physical books with zero waste, zero fraud, and complete financial peace of mind.
        </p>

        {/* Quick Workflow Jumper */}
        <div className="pt-2 flex flex-wrap justify-center gap-2 text-xs font-semibold">
          <a
            href="#barter"
            className="px-3.5 py-1.5 rounded-full bg-terracotta-50 text-terracotta border border-terracotta-200 hover:bg-terracotta-100 transition-colors flex items-center gap-1.5"
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>1. Peer Barter (0% Cash)</span>
          </a>
          <a
            href="#rentals"
            className="px-3.5 py-1.5 rounded-full bg-forest-50 text-forest border border-forest-200 hover:bg-forest-100 transition-colors flex items-center gap-1.5"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>2. Semester Rentals & Escrow</span>
          </a>
          <a
            href="#resale"
            className="px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors flex items-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>3. Second-Hand Resale</span>
          </a>
          <a
            href="#donation"
            className="px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors flex items-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5" />
            <span>4. Pay-It-Forward Donation</span>
          </a>
          <a
            href="#faq"
            className="px-3.5 py-1.5 rounded-full bg-white text-charcoal-500 border border-warmGray-border hover:bg-ivory transition-colors flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Student FAQs</span>
          </a>
        </div>
      </div>

      {/* 1. Barter */}
      <section id="barter" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-warmGray-border">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-terracotta-50 text-terracotta rounded-2xl">
              <Repeat className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold text-terracotta uppercase tracking-wider block">
                Workflow 01 • Zero-Cash Exchange
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
                Deterministic Peer Barter
              </h2>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 self-start sm:self-auto">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>0% Platform Commission</span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
            Academic exam cycles in India follow predictable patterns: once an aspirant completes NEET or JEE, their reference books sit idle on shelves while they immediately require freshman college engineering or medical texts. Pustak eliminates cash friction by pairing students directly through our mathematical <strong>Deterministic Matching Algorithm</strong>.
          </p>

          <div className="p-4 bg-terracotta-50/50 rounded-2xl border border-terracotta-200 text-xs sm:text-sm text-terracotta-900 flex gap-3 items-start">
            <Sparkles className="w-5 h-5 text-terracotta flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block font-semibold mb-0.5">How the Matching Engine Computes Reciprocal Matches:</strong>
              <p className="text-terracotta-800 leading-relaxed">
                When you list books in your library and specify desired titles on your Wanted List, Pustak compares ISBN-13/ISBN-10 identifiers (+60 points), reciprocal wishlist crossovers (+30 points), and city/campus proximity (+10 points). When mutual intent is confirmed, both students receive instant barter proposal cards.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <span className="w-7 h-7 rounded-full bg-terracotta text-white font-serif font-black text-xs flex items-center justify-center">
              1
            </span>
            <h3 className="font-serif font-bold text-sm text-charcoal">List Books You Own</h3>
            <p className="text-xs text-charcoal-400 leading-relaxed">
              Add finished books to your profile library. Toggle &quot;Available for Exchange&quot; and state honest wear (Pristine, Good, or Marked).
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <span className="w-7 h-7 rounded-full bg-terracotta text-white font-serif font-black text-xs flex items-center justify-center">
              2
            </span>
            <h3 className="font-serif font-bold text-sm text-charcoal">Build Your Wanted List</h3>
            <p className="text-xs text-charcoal-400 leading-relaxed">
              Input titles or ISBNs of syllabus books you need next. Our background engine continuously searches for reciprocal pairs.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <span className="w-7 h-7 rounded-full bg-terracotta text-white font-serif font-black text-xs flex items-center justify-center">
              3
            </span>
            <h3 className="font-serif font-bold text-sm text-charcoal">Propose & Schedule</h3>
            <p className="text-xs text-charcoal-400 leading-relaxed">
              Pair your book with theirs. Agree on a public campus handover zone (library entrance or cafeteria) via controlled in-app chat.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <span className="w-7 h-7 rounded-full bg-terracotta text-white font-serif font-black text-xs flex items-center justify-center">
              4
            </span>
            <h3 className="font-serif font-bold text-sm text-charcoal">Inspect & Confirm</h3>
            <p className="text-xs text-charcoal-400 leading-relaxed">
              Meet in daylight, inspect bindings and page integrity, and tap &quot;Confirm Barter Handover&quot; in the app to seal the exchange.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs text-charcoal-400 bg-warmGray/20 p-4 rounded-xl border border-warmGray-border">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-forest" />
            Zero commission on barter trades
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-forest" />
            7-state escrow transition safeguards
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-forest" />
            Builds verified peer barter reputation
          </span>
        </div>
      </section>

      {/* 2. Rentals */}
      <section id="rentals" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-warmGray-border">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-forest-50 text-forest rounded-2xl">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold text-forest uppercase tracking-wider block">
                Workflow 02 • Term & Semester Use
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
                Textbook Rentals with Honest Escrow
              </h2>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-50 text-forest text-xs font-bold border border-forest-200 self-start sm:self-auto">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Refundable Security Deposit</span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          Standard academic reference texts (such as <em>Higher Engineering Mathematics</em>, medical anatomy manuals, or UPSC guides) cost ₹700 to ₹2,500 brand new, but students typically need them only for a 30 to 90-day semester module. Pustak makes accessing them affordable through structured peer rentals.
        </p>

        {/* Financial Transparency Formula */}
        <div className="p-6 bg-forest-50/40 rounded-2xl border border-forest-200/80 space-y-4">
          <h3 className="font-serif font-bold text-base text-forest-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-forest" />
            <span>Transparent Rental Calculation Breakdown</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-white rounded-xl border border-forest-100 shadow-sm space-y-1">
              <span className="text-charcoal-400 block font-medium">Daily Rental Rate</span>
              <span className="font-serif font-bold text-xl text-charcoal block">₹10 – ₹25 / day</span>
              <p className="text-charcoal-400">Multiplied cleanly by your chosen rental duration (7, 14, 30, 60, or 90 days).</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-forest-100 shadow-sm space-y-1">
              <span className="text-forest block font-medium">Refundable Deposit</span>
              <span className="font-serif font-bold text-xl text-forest block">Held in Escrow</span>
              <p className="text-charcoal-400">Guarantees safe book return. Released directly back to your source account upon return confirmation.</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-forest-100 shadow-sm space-y-1">
              <span className="text-charcoal-400 block font-medium">Platform Service Fee</span>
              <span className="font-serif font-bold text-xl text-charcoal block">5% Flat</span>
              <p className="text-charcoal-400">Calculated only on the rental charge (never on your deposit) to maintain server & escrow security.</p>
            </div>
          </div>
        </div>

        {/* 3 Step Lifecycle */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-3">
            <div className="w-8 h-8 rounded-xl bg-forest text-white font-bold flex items-center justify-center text-sm">
              1
            </div>
            <h3 className="font-serif font-bold text-base text-charcoal">Reservation & Inventory Lock</h3>
            <p className="text-xs text-charcoal-500 leading-relaxed">
              Select your start date and target return date. That physical copy is immediately locked, preventing date-overlap conflicts or double-booking by others.
            </p>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-3">
            <div className="w-8 h-8 rounded-xl bg-forest text-white font-bold flex items-center justify-center text-sm">
              2
            </div>
            <h3 className="font-serif font-bold text-base text-charcoal">Escrow Safety Custody</h3>
            <p className="text-xs text-charcoal-500 leading-relaxed">
              Your security deposit is locked in RBI-compliant platform escrow—it is never given directly to the book owner until the rental lifecycle terminates normally.
            </p>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-3">
            <div className="w-8 h-8 rounded-xl bg-forest text-white font-bold flex items-center justify-center text-sm">
              3
            </div>
            <h3 className="font-serif font-bold text-base text-charcoal">Return & Instant Deposit Settle</h3>
            <p className="text-xs text-charcoal-500 leading-relaxed">
              Return the book on or before the due date. The owner inspects condition and confirms return in the app. Your deposit refund triggers automatically.
            </p>
          </div>
        </div>

        {/* Early Return & Extension policies */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 flex gap-3 items-start">
            <RotateCcw className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-emerald-900 font-semibold mb-0.5">Early Return Flexibility:</strong>
              <p className="text-emerald-800 leading-relaxed">
                Finished syllabus earlier than planned? Return the book early and receive a 70% pro-rated refund on the remaining unused rental days.
              </p>
            </div>
          </div>
          <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 flex gap-3 items-start">
            <Clock className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-blue-900 font-semibold mb-0.5">Exam Postponement Extension:</strong>
              <p className="text-blue-800 leading-relaxed">
                If exams get pushed back, extend your active rental directly from your dashboard before the return deadline with zero penalty charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Buy & Sell */}
      <section id="resale" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-warmGray-border">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-50 text-blue-700 rounded-2xl">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">
                Workflow 03 • Permanent Ownership
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
                Second-Hand Resale Marketplace
              </h2>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 self-start sm:self-auto">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Single-Copy Concurrency Locking</span>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          When students graduate or complete coaching, they can sell physical textbooks directly to junior peers at 50% to 75% savings compared to bookstore retail prices. Every transaction is guarded with an automated <strong>48-hour Buyer Inspection Grace Period</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-sm text-charcoal">Zero Double-Selling</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Once a buyer proceeds to order, Pustak locks inventory for 15 minutes. Once payment succeeds, the listing status transitions immediately to RESERVED, eliminating race conditions.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-sm text-charcoal">Handover or Speed Post</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Sellers and buyers can coordinate a zero-cost physical meeting on campus, or fulfill through tracked India Post Speed Post with shipment tracking numbers recorded in-app.
            </p>
          </div>

          <div className="p-5 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-sm text-charcoal">Seller Payout Protection</h3>
            <p className="text-charcoal-400 leading-relaxed">
              Seller payouts are safeguarded. Funds are released after buyer confirmation or 48 hours following delivery, protecting buyers from counterfeit editions and sellers from chargeback scams.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Donation */}
      <section id="donation" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-6 scroll-mt-24">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-50 text-amber-800 rounded-2xl">
            <Heart className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
              Workflow 04 • Student Solidarity
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
              Pay-It-Forward Textbook Donations
            </h2>
          </div>
        </div>

        <p className="text-sm sm:text-base text-charcoal-500 leading-relaxed">
          Finished your competitive exam or semester and want to pass on your blessing to someone who can&apos;t afford costly books? List your books under <strong>Donation (Free for Students)</strong>. Verified students from government colleges or scholarship programs can request them at ₹0 cost.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-amber-800 block mb-1">100% Free Transfer</span>
            <p className="text-charcoal-400">Zero book cost, zero platform fee. The recipient pays only optional courier shipping if meeting in person isn&apos;t possible.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-amber-800 block mb-1">Beneficiary Queue</span>
            <p className="text-charcoal-400">Prioritizes students verified through government institutions, scholarships, or library requests.</p>
          </div>
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <span className="font-bold text-amber-800 block mb-1">Donor Honor Roll</span>
            <p className="text-charcoal-400">Every donated book earns you a permanent Donor Badge and verified contributor recognition on Pustak.</p>
          </div>
        </div>
      </section>

      {/* Handover Protocol Blueprint */}
      <section className="bg-gradient-to-br from-forest-900 to-charcoal text-white rounded-3xl p-8 sm:p-12 space-y-8 shadow-book-lg">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold text-forest-200 uppercase tracking-widest block">
            Safe Handover Protocol
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
            The 4-Step Handover Protocol
          </h2>
          <p className="text-xs sm:text-sm text-forest-100 leading-relaxed">
            Whether you are bartering, renting, or buying, every physical exchange must follow this simple 4-step procedure for mutual security:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 space-y-2">
            <div className="p-2.5 bg-forest-600/80 rounded-xl w-fit text-white">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-terracotta-300 font-serif font-black text-xs block">STEP 01</span>
            <h4 className="font-serif font-bold text-sm text-white">Choose Public Handover Zone</h4>
            <p className="text-xs text-forest-100 leading-relaxed">
              Agree to meet at your college library entrance, university canteen, or metro station gate during daylight hours.
            </p>
          </div>

          <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 space-y-2">
            <div className="p-2.5 bg-forest-600/80 rounded-xl w-fit text-white">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-terracotta-300 font-serif font-black text-xs block">STEP 02</span>
            <h4 className="font-serif font-bold text-sm text-white">The 3-Minute Physical Check</h4>
            <p className="text-xs text-forest-100 leading-relaxed">
              Inspect the spine binding, verify no missing pages, confirm syllabus edition, and check for excessive highlighter ink.
            </p>
          </div>

          <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 space-y-2">
            <div className="p-2.5 bg-forest-600/80 rounded-xl w-fit text-white">
              <UserCheck className="w-5 h-5" />
            </div>
            <span className="text-terracotta-300 font-serif font-black text-xs block">STEP 03</span>
            <h4 className="font-serif font-bold text-sm text-white">Inspect First, Confirm Second</h4>
            <p className="text-xs text-forest-100 leading-relaxed">
              Never click &quot;Handover Completed&quot; before you hold the book. Either party has the right to politely decline if condition is misrepresented.
            </p>
          </div>

          <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 space-y-2">
            <div className="p-2.5 bg-forest-600/80 rounded-xl w-fit text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-terracotta-300 font-serif font-black text-xs block">STEP 04</span>
            <h4 className="font-serif font-bold text-sm text-white">Mutual Digital Handshake</h4>
            <p className="text-xs text-forest-100 leading-relaxed">
              Both parties tap confirm in the Pustak app. State transitions immediately, funds/deposits update, and exchange karma is awarded.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="bg-white rounded-3xl p-8 sm:p-10 border border-warmGray-border shadow-book space-y-8 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-forest uppercase tracking-wider block">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
            Frequently Asked Questions by Students
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-400">
            Everything you need to know about navigating transactions on Pustak safely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-charcoal text-base">
              What happens if a rented book is damaged or lost?
            </h3>
            <p className="text-charcoal-500 leading-relaxed">
              If a borrower returns a book with severe water damage, missing chapters, or broken spine binding, the owner can submit photographic evidence upon return. Our arbitration team reviews the condition versus listing photos. Legitimate damage costs are deducted from the borrower&apos;s escrowed security deposit, and the remainder is refunded.
            </p>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-charcoal text-base">
              Can I barter books of different MRP values?
            </h3>
            <p className="text-charcoal-500 leading-relaxed">
              Yes! Barter on Pustak is based on mutual utility rather than retail price. If an aspirant has completed JEE Physics and needs Medical Biology of equivalent study value, both parties can agree to exchange regardless of minor retail price differences.
            </p>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-charcoal text-base">
              How does Pustak prevent commercial book piracy?
            </h3>
            <p className="text-charcoal-500 leading-relaxed">
              Pustak strictly enforces India&apos;s Copyright Act. We forbid the listing of unauthorized commercial photocopies, pirated scanned PDFs, or bootleg prints of coaching institute modules. Genuine second-hand physical books are protected under the first-sale doctrine. Infringing listings are deleted instantly and repeated offenders banned.
            </p>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-charcoal text-base">
              Do I have to pay to use Pustak?
            </h3>
            <p className="text-charcoal-500 leading-relaxed">
              Browsing, listing, deterministic barter matching, and book donations are 100% free with zero fees. For paid rentals and second-hand sales, a modest 5% platform maintenance fee is deducted to cover secure server operations, payment gateways, and escrow administration.
            </p>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-charcoal text-base">
              Can I exchange books with students outside my city?
            </h3>
            <p className="text-charcoal-500 leading-relaxed">
              Yes. While local campus handovers are recommended for zero shipping cost, students across different cities can coordinate delivery via India Post (Book Post / Speed Post). Tracking numbers must be entered into the Pustak order dashboard for escrow tracking.
            </p>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border space-y-2">
            <h3 className="font-serif font-bold text-charcoal text-base">
              How do I get the Verified Student badge?
            </h3>
            <p className="text-charcoal-500 leading-relaxed">
              Register using your college or university email address (ending in <code>.ac.in</code> or <code>.edu.in</code>), or upload a photo of your current student ID in Profile Settings. Our team verifies college credentials within 12 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <div className="text-center pt-4 space-y-4">
        <h2 className="text-2xl font-serif font-bold text-charcoal">
          Ready to Start Circulating Textbooks?
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/register"
            className="px-8 py-3.5 bg-forest text-white font-semibold rounded-xl text-sm hover:bg-forest-600 transition-colors shadow-book flex items-center gap-2"
          >
            <span>Create Free Student Account</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/explore"
            className="px-8 py-3.5 bg-white border border-warmGray-border text-charcoal font-semibold rounded-xl text-sm hover:bg-ivory transition-colors shadow-sm"
          >
            Explore Available Books
          </Link>
        </div>
      </div>
    </div>
  );
}
