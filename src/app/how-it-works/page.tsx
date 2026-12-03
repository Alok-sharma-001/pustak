'use client';

import React, { useState } from 'react';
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
  Search,
  Lock,
  Star,
  AlertTriangle,
  Users,
  ChevronRight,
  Plus,
  Minus,
  Sparkles,
  Leaf,
  Tag,
  GraduationCap,
  ListOrdered,
  MessageSquareQuote,
} from 'lucide-react';

export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState<'barter' | 'rentals' | 'resale' | 'donations'>('barter');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const workflows = {
    barter: {
      title: 'Peer Barter (0% Cash)',
      subtitle:
        'Exchange books directly with another student based on mutual need. No money is involved — just swap books of similar academic value.',
      bullets: [
        'Deterministic matching based on book title and relevance',
        'Suggests potential matches from nearby colleges/cities',
        'Chat and confirm before handover',
        'Completely free for verified students',
      ],
      ctaText: 'Start Bartering',
      ctaHref: '/dashboard/barter',
      steps: [
        { num: '1', title: 'List the books you own', desc: 'Add books you are willing to exchange.' },
        { num: '2', title: 'Build your wanted list', desc: 'Specify the books you need.' },
        { num: '3', title: 'Get match suggestions', desc: 'Our system finds the best matches.' },
        { num: '4', title: 'Confirm and exchange', desc: 'Chat, agree and meet for handover.' },
      ],
    },
    rentals: {
      title: 'Textbook Rentals (Verified Escrow)',
      subtitle:
        'Rent books for a semester or specific exam duration at affordable rates with 100% secure deposit protection.',
      bullets: [
        'Transparent daily fees (₹10–₹25/day) without buying expensive editions',
        'Automated escrow locks deposit until book return is confirmed',
        'Photo condition check at handover prevents wear-and-tear disputes',
        'Flexible extension options if your semester exams are rescheduled',
      ],
      ctaText: 'Browse Rentals',
      ctaHref: '/explore?type=RENT',
      steps: [
        { num: '1', title: 'Pick your duration', desc: 'Choose 14, 30, or 90 days for your term.' },
        { num: '2', title: 'Deposit in escrow', desc: 'Security deposit held safely during rental.' },
        { num: '3', title: 'Handover & verify', desc: 'Inspect book pages and confirm pickup.' },
        { num: '4', title: 'Return & refund', desc: 'Return on time and deposit is immediately released.' },
      ],
    },
    resale: {
      title: 'Second-Hand Resale (Save 50–75%)',
      subtitle:
        'Buy or sell pre-owned university textbooks directly between students at honest prices without middlemen markups.',
      bullets: [
        'Verified condition grades (Like New, Good, Fair)',
        'Single-copy concurrency protection prevents duplicate orders',
        'Direct peer chat to discuss edition details and pickup spot',
        'Tracked delivery or campus library handover options',
      ],
      ctaText: 'Explore Resale Books',
      ctaHref: '/explore?type=SALE',
      steps: [
        { num: '1', title: 'Search syllabus title', desc: 'Locate books by author, course, or ISBN.' },
        { num: '2', title: 'Review real photos', desc: 'Inspect condition ratings and seller notes.' },
        { num: '3', title: 'Secure payment', desc: 'Funds held securely until delivery confirmation.' },
        { num: '4', title: 'Receive & learn', desc: 'Collect textbook and leave a peer review.' },
      ],
    },
    donations: {
      title: 'Pay It Forward Donations (Zero Cost)',
      subtitle:
        'Cleared your competitive exam or semester? Pass your reference books down to juniors and underprivileged students.',
      bullets: [
        '100% free textbook access for verified student aspirants',
        'Direct handoff to genuine learners in need across India',
        'Build community goodwill and earn verified donor badges',
        'Help eliminate paper waste and promote sustainable study',
      ],
      ctaText: 'Donate a Book',
      ctaHref: '/dashboard/listings/new',
      steps: [
        { num: '1', title: 'List cleared books', desc: 'Mark availability as Free Student Donation.' },
        { num: '2', title: 'Verified aspirant requests', desc: 'A verified student sends a polite request.' },
        { num: '3', title: 'Coordinate handover', desc: 'Meet on campus or dispatch via SpeedPost.' },
        { num: '4', title: 'Empower a learner', desc: 'Give someone the tools to clear their exam.' },
      ],
    },
  };

  const currentWorkflow = workflows[activeTab];

  const faqs = [
    {
      q: 'What happens if a rented book is damaged or lost?',
      a: 'For rentals, a refundable security deposit is held securely in escrow. If a book is returned with unexpected damage (torn pages, water damage, or binding breakage), the owner can submit a condition report. Pustak reviews pre-handover condition logs and mediates fairly, deducting only the reasonable repair cost and refunding the remainder.',
    },
    {
      q: 'Do I have to pay to use Pustak?',
      a: 'No! Peer barter, book donations, and personal library listings are 100% free with zero platform commission. For textbook rentals and second-hand sales, a nominal 5% platform maintenance fee covers verified identity processing, escrow protection, and payment safety.',
    },
    {
      q: 'Can I barter books of different MRP values?',
      a: 'Yes. Barter on Pustak is based on mutual academic utility rather than strict monetary equivalence. For instance, swapping an organic chemistry guide for an Indian polity textbook is completely valid as long as both participating students agree.',
    },
    {
      q: 'Can I exchange books with students outside my city?',
      a: 'Yes. While most students prefer on-campus or local metro meetups, inter-city exchanges and rentals are supported via SpeedPost or courier. Both parties confirm shipping tracking numbers inside the in-app chat.',
    },
    {
      q: 'How does Pustak prevent commercial book piracy?',
      a: 'We enforce a strict zero-tolerance anti-piracy policy. Commercial photocopies, pirated printings, and unauthorized PDF scans are strictly prohibited. Listings are subject to automated ISBN validation and community moderation to honor author copyright.',
    },
    {
      q: 'How do I get the Verified Student badge?',
      a: 'Upload a clear photo of your student identity card, institute email (.ac.in / .edu.in), or coaching admission receipt. Our verification team reviews your documents within a few hours to award your Verified Student badge.',
    },
  ];

  return (
    <div className="space-y-12 pb-16 bg-[#FDFBF7]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FAF8F2] to-[#FDFBF7] border-b border-warmGray-border/70 pt-6 pb-12 sm:pt-8 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-xs text-charcoal-400 mb-4">
            <Link href="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-charcoal-300" />
            <span className="text-charcoal-500 font-medium">How It Works</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-4">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-charcoal tracking-tight leading-tight">
                How Pustak Works
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-charcoal-400 max-w-xl leading-relaxed">
                A simple, safe and affordable way for students to access, share and circulate textbooks.
              </p>

              {/* 4 Feature Pills Row */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs">
                {/* 1 */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF7F2] border border-[#CEEFE7] text-charcoal">
                  <Leaf className="w-3.5 h-3.5 text-forest" />
                  <span className="font-semibold text-charcoal text-[11px]">Zero Waste</span>
                  <span className="text-[10px] text-charcoal-400">/ Maximise book reuse</span>
                </div>

                {/* 2 */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF7F2] border border-[#CEEFE7] text-charcoal">
                  <Tag className="w-3.5 h-3.5 text-forest" />
                  <span className="font-semibold text-charcoal text-[11px]">Affordable</span>
                  <span className="text-[10px] text-charcoal-400">/ Save 50–100%</span>
                </div>

                {/* 3 */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF7F2] border border-[#CEEFE7] text-charcoal">
                  <ShieldCheck className="w-3.5 h-3.5 text-forest" />
                  <span className="font-semibold text-charcoal text-[11px]">Student Verified</span>
                  <span className="text-[10px] text-charcoal-400">/ Trusted community</span>
                </div>

                {/* 4 */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EBF7F2] border border-[#CEEFE7] text-charcoal">
                  <GraduationCap className="w-3.5 h-3.5 text-forest" />
                  <span className="font-semibold text-charcoal text-[11px]">Built for India</span>
                  <span className="text-[10px] text-charcoal-400">/ Colleges, coaching &amp; more</span>
                </div>
              </div>
            </div>

            {/* Right Graphic: Illustrated Hero Book Stack */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-[460px] flex items-center justify-center group bg-transparent">
                <img
                  src="/images/hiw-hero-books.svg"
                  alt="Borrow, Rent, Exchange, Donate - Same Books, New Opportunities"
                  className="w-full h-auto object-contain max-h-[260px] transform group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left Text */}
          <div className="md:col-span-7 space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
              Overview
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-400 leading-relaxed max-w-2xl">
              Pustak enables students to circulate physical textbooks through four ways: barter, rent, buy/sell second-hand, or donate. Everything is designed for students, by students.
            </p>
          </div>

          {/* Right Banner Card */}
          <div className="md:col-span-5">
            <Link
              href="/register"
              className="p-3.5 sm:p-4 rounded-2xl bg-[#EFF8F3] border border-[#CEEBD9] hover:border-forest/40 hover:shadow-xs transition-all flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-emerald-100 text-forest flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-forest group-hover:text-forest-600 transition-colors">
                    A growing community
                  </h4>
                  <p className="text-[11px] text-charcoal-400 mt-0.5 leading-snug">
                    Join thousands of students across India who are making education more accessible.
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-forest flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. THE 4 WAYS TO USE PUSTAK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
            The 4 Ways to Use Pustak
          </h2>
          <p className="text-xs text-charcoal-400 mt-0.5">
            Choose the option that fits your need.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Option 1: Barter */}
          <div className="p-5 rounded-2xl bg-[#FFF9F6] border border-[#FDE5DA] flex flex-col justify-between hover:shadow-xs transition-all">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#FDEFE9] text-[#C75D35] flex items-center justify-center mb-3">
                <Repeat className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-[#C75D35] mb-1.5">
                1. Peer Barter (0% Cash)
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed mb-4">
                Exchange books directly with another student. No money involved — just mutual utility.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('barter')}
              className="text-xs font-semibold text-charcoal hover:text-[#C75D35] flex items-center gap-1 transition-colors group self-start"
            >
              <span>Learn More</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Option 2: Rentals */}
          <div className="p-5 rounded-2xl bg-[#F4FAF7] border border-[#DDF0E7] flex flex-col justify-between hover:shadow-xs transition-all">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#EAF6F0] text-[#1D744E] flex items-center justify-center mb-3">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-charcoal mb-1.5">
                2. Textbook Rentals
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed mb-4">
                Rent books for a semester or specific duration at affordable rates with secure deposits.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('rentals')}
              className="text-xs font-semibold text-charcoal hover:text-forest flex items-center gap-1 transition-colors group self-start"
            >
              <span>Learn More</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Option 3: Resale */}
          <div className="p-5 rounded-2xl bg-[#F4F8FC] border border-[#DCE8F7] flex flex-col justify-between hover:shadow-xs transition-all">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#EDF4FC] text-[#2970C4] flex items-center justify-center mb-3">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-charcoal mb-1.5">
                3. Second Hand Resale
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed mb-4">
                Buy or sell pre-owned textbooks at 50–75% lower prices than retail.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('resale')}
              className="text-xs font-semibold text-charcoal hover:text-[#2970C4] flex items-center gap-1 transition-colors group self-start"
            >
              <span>Learn More</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Option 4: Donations */}
          <div className="p-5 rounded-2xl bg-[#FCF8F5] border border-[#F6E6DC] flex flex-col justify-between hover:shadow-xs transition-all">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#FCEEE8] text-[#C75D35] flex items-center justify-center mb-3">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-sm text-charcoal mb-1.5">
                4. Pay It Forward Donations
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed mb-4">
                Give your books to students who need them. Completely free for verified students.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('donations')}
              className="text-xs font-semibold text-charcoal hover:text-[#C75D35] flex items-center gap-1 transition-colors group self-start"
            >
              <span>Learn More</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. STEP-BY-STEP PROCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
            Step-by-Step Process
          </h2>
          <p className="text-xs text-charcoal-400 mt-0.5">
            From listing to receiving, here&apos;s how a typical transaction works.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 relative">
          {/* Step 1 */}
          <div className="p-4 rounded-2xl bg-white border border-warmGray-border shadow-2xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center justify-center">
                  1
                </span>
                <div className="w-7 h-7 rounded-full bg-[#FEEFEA] text-[#C75D35] flex items-center justify-center">
                  <Search className="w-3.5 h-3.5" />
                </div>
              </div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-1">
                List or Search
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                List the books you have or search for the books you need.
              </p>
            </div>
            <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-warmGray-muted">
              <ArrowRight className="w-3.5 h-3.5 text-charcoal-300" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-2xl bg-white border border-warmGray-border shadow-2xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center justify-center">
                  2
                </span>
                <div className="w-7 h-7 rounded-full bg-[#EAF6F0] text-[#1D744E] flex items-center justify-center">
                  <ListOrdered className="w-3.5 h-3.5" />
                </div>
              </div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-1">
                Choose Your Option
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Select barter, rent, buy/sell or donate.
              </p>
            </div>
            <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-warmGray-muted">
              <ArrowRight className="w-3.5 h-3.5 text-charcoal-300" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-2xl bg-white border border-warmGray-border shadow-2xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold flex items-center justify-center">
                  3
                </span>
                <div className="w-7 h-7 rounded-full bg-[#EDF4FC] text-[#2970C4] flex items-center justify-center">
                  <MessageSquareQuote className="w-3.5 h-3.5" />
                </div>
              </div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-1">
                Connect &amp; Confirm
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Chat with the other student, confirm details and agree to the exchange.
              </p>
            </div>
            <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-warmGray-muted">
              <ArrowRight className="w-3.5 h-3.5 text-charcoal-300" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-4 rounded-2xl bg-white border border-warmGray-border shadow-2xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center justify-center">
                  4
                </span>
                <div className="w-7 h-7 rounded-full bg-[#EBF7F2] text-forest flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
              </div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-1">
                Secure Exchange
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Follow the platform&apos;s safety guidelines for handover or shipping.
              </p>
            </div>
            <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-warmGray-muted">
              <ArrowRight className="w-3.5 h-3.5 text-charcoal-300" />
            </div>
          </div>

          {/* Step 5 */}
          <div className="p-4 rounded-2xl bg-white border border-warmGray-border shadow-2xs relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="w-5 h-5 rounded-full bg-sky-100 text-sky-800 text-[11px] font-bold flex items-center justify-center">
                  5
                </span>
                <div className="w-7 h-7 rounded-full bg-[#EDF4FC] text-[#2970C4] flex items-center justify-center">
                  <BookOpen className="w-3.5 h-3.5" />
                </div>
              </div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-1">
                Receive &amp; Learn
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Get your book and continue your academic journey!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DETAILED WORKFLOWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
            Detailed Workflows
          </h2>
          <p className="text-xs text-charcoal-400 mt-0.5">
            Learn how each option works in detail.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <button
            onClick={() => setActiveTab('barter')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'barter'
                ? 'bg-[#FFF6F2] border border-[#F5C7B6] text-[#A64B2A] shadow-2xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <Repeat className="w-3.5 h-3.5 text-[#A64B2A]" />
            <span>Peer Barter</span>
          </button>

          <button
            onClick={() => setActiveTab('rentals')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'rentals'
                ? 'bg-[#F2FBF7] border border-[#BDE8D4] text-[#1D744E] shadow-2xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-[#1D744E]" />
            <span>Rentals</span>
          </button>

          <button
            onClick={() => setActiveTab('resale')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'resale'
                ? 'bg-[#F2F8FD] border border-[#BFDBFE] text-[#2970C4] shadow-2xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#2970C4]" />
            <span>Second-Hand Resale</span>
          </button>

          <button
            onClick={() => setActiveTab('donations')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'donations'
                ? 'bg-[#FDF4F5] border border-[#FECDD3] text-[#BE123C] shadow-2xs'
                : 'bg-white border border-warmGray-border text-charcoal-500 hover:bg-ivory'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-[#BE123C]" />
            <span>Donations</span>
          </button>
        </div>

        {/* Tab Content Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-warmGray-border shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FEEFEA] text-[#C75D35] flex items-center justify-center flex-shrink-0">
                  <Repeat className="w-4 h-4" />
                </div>
                <h3 className="font-serif font-black text-base sm:text-lg text-charcoal">
                  {currentWorkflow.title}
                </h3>
              </div>

              <p className="text-xs text-charcoal-400 leading-relaxed">
                {currentWorkflow.subtitle}
              </p>

              {/* Bullet Points */}
              <ul className="space-y-2 pt-1">
                {currentWorkflow.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-charcoal">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href={currentWorkflow.ctaHref}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest hover:bg-forest-600 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>{currentWorkflow.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Middle Graphic: Hand-to-Hand Book Exchange */}
            <div className="lg:col-span-3 flex justify-center items-center">
              <div className="relative w-48 sm:w-56 h-auto flex items-center justify-center">
                <img
                  src="/images/hiw-exchange-hands.svg"
                  alt="Physical book exchange between students"
                  className="w-full h-auto object-contain max-h-[170px]"
                />
              </div>
            </div>

            {/* Right Steps Column */}
            <div className="lg:col-span-4 space-y-3.5 pl-0 lg:pl-4 border-t lg:border-t-0 lg:border-l border-warmGray-border/70 pt-6 lg:pt-0">
              {currentWorkflow.steps.map((st, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#FEEFEA] text-[#C75D35] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {st.num}
                  </span>
                  <div>
                    <h4 className="font-serif font-bold text-xs text-charcoal">
                      {st.title}
                    </h4>
                    <p className="text-[11px] text-charcoal-400 leading-relaxed mt-0.5">
                      {st.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAFETY & VERIFICATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
              Safety &amp; Verification
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              Your trust and safety are our top priorities.
            </p>
          </div>
          <Link
            href="/safety"
            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-warmGray-border bg-white hover:bg-ivory text-charcoal flex items-center gap-1 transition-colors"
          >
            <span>Learn More</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="p-4 rounded-2xl bg-[#F0F8F4] border border-[#D5EADF] flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 text-forest">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-0.5">
                Verified Student Accounts
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Only verified students from colleges and institutes can list or request books.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-4 rounded-2xl bg-[#FFF6EF] border border-[#FBE3D1] flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-[#FFE8D6] flex items-center justify-center flex-shrink-0 text-[#C76744]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-0.5">
                Secure Transactions
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Rental deposits are held securely and released after successful return.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-4 rounded-2xl bg-[#F0F7FF] border border-[#D3E7FC] flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0 text-[#1E70BA]">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-0.5">
                Community Reviews
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Real reviews help you make better and safer exchanges.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="p-4 rounded-2xl bg-[#FFF1F1] border border-[#FCD9D9] flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 text-[#D8435F]">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xs sm:text-sm text-charcoal mb-0.5">
                Report &amp; Support
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Easy reporting and 24/7 support for any issues.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              Everything you need to know about using Pustak.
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

        {/* 2-Column Accordions Grid */}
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

      {/* 8. READY TO START CIRCULATING TEXTBOOKS? CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#EAF7F2] border border-[#CEEBD9] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs relative overflow-hidden">
          {/* Left: Graduation Cap & Book Stack */}
          <div className="flex items-center gap-5">
            <div className="w-24 sm:w-28 flex-shrink-0 flex items-center justify-center">
              <img
                src="/images/hiw-grad-cap.svg"
                alt="Graduate cap on textbook stack"
                className="w-full h-auto object-contain max-h-[95px]"
              />
            </div>

            <div className="space-y-1">
              <h2 className="font-serif font-black text-lg sm:text-xl md:text-2xl text-charcoal">
                Ready to Start Circulating Textbooks?
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-400 max-w-lg leading-relaxed">
                Join thousands of students who are making education more affordable and sustainable.
              </p>
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0 z-10">
            <Link
              href="/register"
              className="px-5 py-2.5 rounded-full bg-forest hover:bg-forest-600 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/explore"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-ivory text-charcoal border border-warmGray-border text-xs font-semibold shadow-2xs transition-colors"
            >
              Explore Books
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
