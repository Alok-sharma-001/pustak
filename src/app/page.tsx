import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { BookCard } from '@/components/BookCard';
import {
  BookOpen,
  ArrowRight,
  Repeat,
  Clock,
  Sparkles,
  ShieldCheck,
  GraduationCap,
  Scale,
  Search,
  CheckCircle,
} from 'lucide-react';

export const revalidate = 60; // ISR 60 seconds

export default async function HomePage() {
  const recentListings = await prisma.listing.findMany({
    where: { status: 'ACTIVE' },
    include: {
      book: true,
      user: {
        select: {
          name: true,
          college: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 8,
  });

  const categories = [
    {
      name: 'Medical / NEET',
      slug: 'medical-neet',
      count: '1,200+ Books',
      icon: '🩺',
      desc: 'NCERT biology, chemistry question banks, MTG Fingertips & anatomy texts',
    },
    {
      name: 'Engineering / JEE',
      slug: 'engineering-jee',
      count: '2,400+ Books',
      icon: '📐',
      desc: 'H.C. Verma, Irodov physics, OP Tandon & B.Tech semester textbooks',
    },
    {
      name: 'UPSC / Civil Services',
      slug: 'upsc-civil-services',
      count: '950+ Books',
      icon: '🏛️',
      desc: 'Laxmikanth Polity, Spectrum modern history, Ramesh Singh economy',
    },
    {
      name: 'College Textbooks',
      slug: 'college-textbooks',
      count: '3,100+ Books',
      icon: '📚',
      desc: 'Higher Engineering Maths, Commerce, Economics & Humanities',
    },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ivory via-ivory to-white border-b border-warmGray-border pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-50 border border-forest-200 text-xs font-semibold text-forest mb-6">
            <Sparkles className="w-3.5 h-3.5 text-forest" />
            <span>Community-Powered Learning Marketplace for India</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-charcoal tracking-tight max-w-4xl mx-auto leading-[1.15]">
            Read More. Spend Less. <br />
            <span className="text-forest underline decoration-terracotta/50 underline-offset-8">
              Share Knowledge.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-charcoal-400 max-w-2xl mx-auto leading-relaxed">
            Exchange physical books through barter, rent semester textbooks with verified deposit protection, or find second-hand notes directly from peer students.
          </p>

          {/* Prominent Search Bar */}
          <div className="mt-8 max-w-2xl mx-auto">
            <form action="/explore" method="GET" className="flex items-center bg-white p-2 rounded-2xl border-2 border-forest/30 shadow-book-lg focus-within:border-forest transition-colors">
              <Search className="w-5 h-5 text-charcoal-400 ml-3 pointer-events-none" />
              <input
                type="search"
                name="q"
                placeholder="Search by title, author, NEET, JEE, UPSC, or ISBN..."
                className="w-full px-3 py-2 text-sm text-charcoal placeholder-charcoal-400 bg-transparent focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-forest text-white rounded-xl text-sm font-semibold hover:bg-forest-600 transition-colors shadow flex-shrink-0"
              >
                Search
              </button>
            </form>
          </div>

          {/* Quick Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold">
            <Link
              href="/explore"
              className="px-5 py-2.5 bg-forest text-white rounded-xl hover:bg-forest-600 transition-colors shadow-sm flex items-center gap-2"
            >
              <span>Explore All Books</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard/barter"
              className="px-5 py-2.5 bg-terracotta-50 text-terracotta-700 border border-terracotta-200 rounded-xl hover:bg-terracotta-100 transition-colors flex items-center gap-2"
            >
              <Repeat className="w-4 h-4" />
              <span>Exchange via Barter</span>
            </Link>
            <Link
              href="/explore?type=RENT"
              className="px-5 py-2.5 bg-white border border-warmGray-border text-charcoal rounded-xl hover:bg-ivory transition-colors flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-forest" />
              <span>Rent a Book</span>
            </Link>
            <Link
              href="/dashboard/listings/new"
              className="px-5 py-2.5 bg-white border border-warmGray-border text-charcoal rounded-xl hover:bg-ivory transition-colors"
            >
              Sell or Donate a Book
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-forest uppercase tracking-wider block">
              Academic Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal mt-1">
              Popular Study Categories
            </h2>
          </div>
          <Link
            href="/explore"
            className="text-xs font-semibold text-forest hover:text-forest-600 flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group p-6 bg-white rounded-2xl border border-warmGray-border hover:border-forest/40 hover:shadow-book-lg transition-all"
            >
              <span className="text-3xl block mb-3">{cat.icon}</span>
              <h3 className="font-serif font-bold text-base text-charcoal group-hover:text-forest transition-colors">
                {cat.name}
              </h3>
              <p className="text-xs text-charcoal-400 mt-1 line-clamp-2 leading-relaxed">
                {cat.desc}
              </p>
              <span className="inline-block mt-4 text-[11px] font-semibold text-terracotta bg-terracotta-50 px-2.5 py-1 rounded-full border border-terracotta-100">
                {cat.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Visual Barter Explanation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-forest to-forest-800 rounded-3xl p-8 sm:p-12 text-white shadow-book-lg">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-forest-200 block">
              Zero-Cash Knowledge Exchange
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black mt-2 leading-tight">
              How Physical Book Barter Works
            </h2>
            <p className="mt-3 text-sm sm:text-base text-forest-100 leading-relaxed">
              Why buy new when you can swap? Our deterministic matching engine connects your wanted books with classmates seeking books you already finished studying.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <span className="text-terracotta-300 font-serif font-black text-2xl block mb-2">01</span>
              <h4 className="font-serif font-bold text-base mb-1">List Books in Your Library</h4>
              <p className="text-xs text-forest-100 leading-relaxed">
                Add books you own and mark them available for exchange. Enter condition and optional ISBN for precision matching.
              </p>
            </div>

            <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <span className="text-terracotta-300 font-serif font-black text-2xl block mb-2">02</span>
              <h4 className="font-serif font-bold text-base mb-1">Set Your Wanted Books</h4>
              <p className="text-xs text-forest-100 leading-relaxed">
                Specify the textbooks you need for your next semester or exam. Our engine searches for reciprocal 2-way swaps.
              </p>
            </div>

            <div className="p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
              <span className="text-terracotta-300 font-serif font-black text-2xl block mb-2">03</span>
              <h4 className="font-serif font-bold text-base mb-1">Accept & Safe Handover</h4>
              <p className="text-xs text-forest-100 leading-relaxed">
                Connect via controlled in-app chat, agree on a campus library handover or SpeedPost exchange, and complete the swap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Listed Books */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-forest uppercase tracking-wider block">
              Fresh Additions
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal mt-1">
              Recently Listed Books
            </h2>
          </div>
          <Link
            href="/explore"
            className="text-xs font-semibold text-forest hover:text-forest-600 flex items-center gap-1"
          >
            <span>Browse All {recentListings.length} Books</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentListings.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-warmGray-border">
            <BookOpen className="w-12 h-12 text-charcoal-300 mx-auto mb-3" />
            <p className="font-serif font-bold text-charcoal text-lg">No books listed yet</p>
            <p className="text-xs text-charcoal-400 mt-1">Be the first to list an academic book in your city!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {recentListings.map((listing) => (
              <BookCard key={listing.id} listing={listing as any} />
            ))}
          </div>
        )}
      </section>

      {/* Transparent Rental Explanation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-warmGray-border shadow-book">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-forest uppercase tracking-wider block">
              Affordable Semesters
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-charcoal mt-1">
              Textbook Rental with Honest Escrow
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-400 mt-2">
              Only need a reference book for 30 or 60 days before exams? Rent for ₹10-15/day without buying expensive copies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-charcoal mb-1">Pick Your Duration</h4>
                <p className="text-xs text-charcoal-400 leading-relaxed">
                  Select start and return dates. Transparent fee breakdown displays daily charge, refundable deposit, and platform fee upfront.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-charcoal mb-1">Owner Confirmation</h4>
                <p className="text-xs text-charcoal-400 leading-relaxed">
                  The book owner reviews availability. Once approved, the payment is held securely in escrow until handover is verified.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-charcoal mb-1">Return & Deposit Refund</h4>
                <p className="text-xs text-charcoal-400 leading-relaxed">
                  Return the undamaged book on schedule. The owner confirms receipt, and your deposit is immediately settled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Community Guarantee */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border flex gap-4 items-start">
            <ShieldCheck className="w-6 h-6 text-forest flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-serif font-bold text-base text-charcoal mb-1">Student Identity Trust</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                Connect with verified college peers and exam aspirants. Controlled messaging preserves phone privacy.
              </p>
            </div>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border flex gap-4 items-start">
            <Scale className="w-6 h-6 text-terracotta flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-serif font-bold text-base text-charcoal mb-1">Anti-Piracy Commitment</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                We strictly prohibit unauthorized commercial photocopies or pirated scans. Every physical book exchange honors author copyright.
              </p>
            </div>
          </div>

          <div className="p-6 bg-ivory rounded-2xl border border-warmGray-border flex gap-4 items-start">
            <GraduationCap className="w-6 h-6 text-forest flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-serif font-bold text-base text-charcoal mb-1">Aspirant Support Circle</h4>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                Donate or free-lend cleared syllabus books to underprivileged students embarking on medical or civil services journeys.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
