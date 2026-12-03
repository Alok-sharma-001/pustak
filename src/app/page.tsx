import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import {
  BookOpen,
  ArrowRight,
  Repeat,
  Clock,
  Tag,
  ShieldCheck,
  GraduationCap,
  Users,
  Search,
  Lock,
  Star,
  AlertTriangle,
  Bot,
  Stethoscope,
  Landmark,
  TrendingUp,
  FileText,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Heart,
  PlusCircle,
  MessageSquareQuote,
  Handshake,
} from 'lucide-react';

export const revalidate = 60; // ISR 60 seconds

export default async function HomePage() {
  const listings = await prisma.listing.findMany({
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
    take: 6,
  });

  const categories = [
    {
      name: 'Engineering',
      count: '12K+ books',
      slug: 'engineering-jee',
      bgColor: 'bg-[#EBF7F4]',
      borderColor: 'border-[#CEEFE7]',
      textColor: 'text-[#1E5D4B]',
      icon: <Bot className="w-6 h-6 text-[#1E5D4B]" />,
    },
    {
      name: 'Medical (NEET)',
      count: '8K+ books',
      slug: 'medical-neet',
      bgColor: 'bg-[#FDF0F2]',
      borderColor: 'border-[#FBD5DC]',
      textColor: 'text-[#D23F5B]',
      icon: <Stethoscope className="w-6 h-6 text-[#D23F5B]" />,
    },
    {
      name: 'JEE Preparation',
      count: '6K+ books',
      slug: 'engineering-jee',
      bgColor: 'bg-[#EEF2FC]',
      borderColor: 'border-[#D9E3FB]',
      textColor: 'text-[#395CB0]',
      icon: <span className="text-xl font-bold font-serif text-[#395CB0]">Σ</span>,
    },
    {
      name: 'UPSC',
      count: '5K+ books',
      slug: 'upsc-civil-services',
      bgColor: 'bg-[#FCF4EA]',
      borderColor: 'border-[#FBE3C8]',
      textColor: 'text-[#C2633C]',
      icon: <Landmark className="w-6 h-6 text-[#C2633C]" />,
    },
    {
      name: 'School Textbooks',
      count: '10K+ books',
      slug: 'college-textbooks',
      bgColor: 'bg-[#EEF7FC]',
      borderColor: 'border-[#D3EAF8]',
      textColor: 'text-[#177EC2]',
      icon: <BookOpen className="w-6 h-6 text-[#177EC2]" />,
    },
    {
      name: 'Competitive Exams',
      count: '4K+ books',
      slug: 'upsc-civil-services',
      bgColor: 'bg-[#FDF1EF]',
      borderColor: 'border-[#FCDCD6]',
      textColor: 'text-[#DB3D2C]',
      icon: <TrendingUp className="w-6 h-6 text-[#DB3D2C]" />,
    },
    {
      name: 'Notes & Materials',
      count: '15K+ listings',
      slug: 'college-textbooks',
      bgColor: 'bg-[#EFF8F2]',
      borderColor: 'border-[#D3EFE0]',
      textColor: 'text-[#287944]',
      icon: <FileText className="w-6 h-6 text-[#287944]" />,
    },
    {
      name: 'Other',
      count: '2K+ books',
      slug: 'explore',
      bgColor: 'bg-[#F6F0FA]',
      borderColor: 'border-[#EBD7F7]',
      textColor: 'text-[#753FB3]',
      icon: <MoreHorizontal className="w-6 h-6 text-[#753FB3]" />,
    },
  ];

  // Featured books mock data aligned with user's mockup & database
  const featuredBooks = [
    {
      id: listings[0]?.id || '1',
      title: 'Physics Part I',
      author: 'HC Verma',
      tag: 'Rent',
      tagColor: 'bg-[#EBF7F0] text-[#1E6D40]',
      price: '₹80/week',
      cover: '/images/physics-hc-verma.png',
    },
    {
      id: listings[1]?.id || '2',
      title: 'Organic Chemistry',
      author: 'M.S. Chouhan',
      tag: 'Buy',
      tagColor: 'bg-[#FEEFEA] text-[#BA4F26]',
      price: '₹300',
      cover: '/images/organic-chemistry.png',
    },
    {
      id: listings[2]?.id || '3',
      title: 'Engineering Mathematics',
      author: 'B.S. Grewal',
      tag: 'Exchange',
      tagColor: 'bg-[#EAF3FD] text-[#2469BA]',
      price: 'Free',
      cover: '/images/engineering-maths.png',
    },
    {
      id: listings[3]?.id || '4',
      title: 'Indian Polity',
      author: 'M. Laxmikanth',
      tag: 'Rent',
      tagColor: 'bg-[#EBF7F0] text-[#1E6D40]',
      price: '₹100/week',
      cover: '/images/indian-polity.png',
    },
    {
      id: listings[4]?.id || '5',
      title: 'Biology (NEET)',
      author: 'NCERT',
      tag: 'Buy',
      tagColor: 'bg-[#FEEFEA] text-[#BA4F26]',
      price: '₹250',
      cover: '/images/biology-neet.png',
    },
    {
      id: listings[5]?.id || '6',
      title: 'Class 12 Physics',
      author: 'NCERT',
      tag: 'Donate',
      tagColor: 'bg-[#F3EDFB] text-[#7134B8]',
      price: 'Free',
      cover: '/images/class12-physics.png',
    },
  ];

  return (
    <div className="space-y-12 pb-16 bg-[#FDFBF7]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#FAF8F2] to-[#FDFBF7] border-b border-warmGray-border/70 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF4EF] border border-[#CCE3D6] text-xs font-semibold text-forest shadow-2xs">
                <Users className="w-3.5 h-3.5 text-forest" />
                <span>Community-Powered Learning Marketplace for India</span>
              </div>

              {/* Headline */}
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black text-charcoal tracking-tight leading-[1.12]">
                Read More. Spend Less. <br />
                <span className="text-forest">Share Knowledge.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm md:text-base text-charcoal-400 max-w-xl leading-relaxed">
                Exchange physical books through barter, rent semester textbooks with verified deposit protection, or find second-hand notes directly from peer students.
              </p>

              {/* Search Bar */}
              <div className="max-w-xl pt-1">
                <form
                  action="/explore"
                  method="GET"
                  className="flex items-center bg-white p-1.5 pl-4 rounded-full border border-warmGray-border shadow-xs focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/20 transition-all"
                >
                  <Search className="w-4 h-4 text-charcoal-400 mr-2 flex-shrink-0" />
                  <input
                    type="search"
                    name="q"
                    placeholder="Search by title, author, NEET, JEE, UPSC, or ISBN..."
                    className="w-full text-xs sm:text-sm text-charcoal placeholder-charcoal-400 bg-transparent focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-forest hover:bg-forest-600 text-white rounded-full text-xs sm:text-sm font-semibold transition-colors flex-shrink-0 shadow-xs"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* Quick Action Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <Link
                  href="/explore"
                  className="px-3.5 py-1.5 bg-[#E8F3EE] hover:bg-[#d8ece2] text-forest font-semibold rounded-full transition-colors flex items-center gap-1.5"
                >
                  <span>Explore Books</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/dashboard/barter"
                  className="px-3.5 py-1.5 bg-[#FFF8F5] border border-[#F2C0B0] hover:bg-[#fdebe5] text-[#A64B2A] font-semibold rounded-full transition-colors flex items-center gap-1.5"
                >
                  <Repeat className="w-3.5 h-3.5 text-[#A64B2A]" />
                  <span>Exchange via Barter</span>
                </Link>
                <Link
                  href="/explore?type=RENT"
                  className="px-3.5 py-1.5 bg-[#F2FBF9] border border-[#BBE3DC] hover:bg-[#e4f5f2] text-[#1E695C] font-semibold rounded-full transition-colors flex items-center gap-1.5"
                >
                  <Clock className="w-3.5 h-3.5 text-[#1E695C]" />
                  <span>Rent a Book</span>
                </Link>
                <Link
                  href="/dashboard/listings/new"
                  className="px-3.5 py-1.5 bg-[#FFFBF7] border border-[#F4CEB4] hover:bg-[#fbede1] text-[#A85822] font-semibold rounded-full transition-colors flex items-center gap-1.5"
                >
                  <Tag className="w-3.5 h-3.5 text-[#A85822]" />
                  <span>Sell or Donate a Book</span>
                </Link>
              </div>

              {/* Trust & Metrics Row */}
              <div className="pt-5 border-t border-warmGray-border/60 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-forest-50 text-forest flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-charcoal leading-tight">10K+</div>
                    <div className="text-[11px] text-charcoal-400">Students Joined</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-forest-50 text-forest flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-charcoal leading-tight">50K+</div>
                    <div className="text-[11px] text-charcoal-400">Books Listed</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-forest-50 text-forest flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-charcoal leading-tight">4.9/5</div>
                    <div className="text-[11px] text-charcoal-400">User Trust Rating</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-forest-50 text-forest flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-charcoal leading-tight">100+</div>
                    <div className="text-[11px] text-charcoal-400">Colleges Across India</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Graphic: Book Stack Visual */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-full max-w-[460px] rounded-2xl overflow-hidden shadow-book-lg border border-warmGray-border/50 group bg-white">
                <img
                  src="/images/hero-book-stack@2x.png"
                  alt="Same Books, New Opportunities - Pustak Academic Book Stack"
                  className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
              Popular Categories
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              Find books and notes across the most popular categories.
            </p>
          </div>
          <Link
            href="/explore"
            className="text-xs font-semibold text-forest hover:text-forest-600 flex items-center gap-1 group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              href={`/categories/${cat.slug}`}
              className={`p-3.5 rounded-xl border ${cat.bgColor} ${cat.borderColor} hover:shadow-xs hover:-translate-y-0.5 transition-all text-center flex flex-col items-center justify-center min-h-[110px] group`}
            >
              <div className="mb-2 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="font-semibold text-xs text-charcoal leading-tight mb-1">
                {cat.name}
              </h3>
              <span className="text-[10px] text-charcoal-400">{cat.count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-5">
          <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
            How It Works
          </h2>
          <p className="text-xs text-charcoal-400 mt-0.5">
            Get the books you need in just a few simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {/* Step 1 */}
          <div className="p-5 rounded-2xl bg-[#F4F9F6] border border-[#E0EFE6] relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <Search className="w-6 h-6 text-forest" />
              </div>
              <h3 className="font-serif font-bold text-sm text-charcoal mb-1.5">
                Find a Book
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                Search for textbooks, reference books, or notes from verified students near you.
              </p>
            </div>
            <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-warmGray-muted">
              <ArrowRight className="w-4 h-4 text-charcoal-300" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-5 rounded-2xl bg-[#FCF6F2] border border-[#F6E8DF] relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-6 h-6 rounded-full bg-[#FEECE5] text-[#C75D35] text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <MessageSquareQuote className="w-6 h-6 text-[#D98262]" />
              </div>
              <h3 className="font-serif font-bold text-sm text-charcoal mb-1.5">
                Choose Your Option
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                Buy, rent, exchange (barter) or request a donation based on your need.
              </p>
            </div>
            <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-warmGray-muted">
              <ArrowRight className="w-4 h-4 text-charcoal-300" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-5 rounded-2xl bg-[#F3F7FC] border border-[#DEECFA] relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-6 h-6 rounded-full bg-[#EAF3FD] text-[#2970C4] text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <Handshake className="w-6 h-6 text-[#2970C4]" />
              </div>
              <h3 className="font-serif font-bold text-sm text-charcoal mb-1.5">
                Connect & Confirm
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                Chat with the owner, confirm details and use our secure exchange process.
              </p>
            </div>
            <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-warmGray-muted">
              <ArrowRight className="w-4 h-4 text-charcoal-300" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-5 rounded-2xl bg-[#FCF4F5] border border-[#F7E1E4] relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-6 h-6 rounded-full bg-[#FCECEE] text-[#C4384B] text-xs font-bold flex items-center justify-center">
                  4
                </span>
                <BookOpen className="w-6 h-6 text-[#C4384B]" />
              </div>
              <h3 className="font-serif font-bold text-sm text-charcoal mb-1.5">
                Get Your Book
              </h3>
              <p className="text-xs text-charcoal-400 leading-relaxed">
                Meet, exchange or get it shipped and start learning!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRUST & SAFETY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
              Trust & Safety
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              A safe and verified community for students, built by students.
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
                Verified Users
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
                For rentals, deposits are protected until you receive the book.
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
                Report & Support
              </h3>
              <p className="text-[11px] text-charcoal-400 leading-relaxed">
                Easy reporting and 24/7 support for any issues.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial & Social Proof Bar */}
        <div className="mt-4 p-3.5 sm:p-4 rounded-2xl bg-white border border-warmGray-border/80 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-charcoal">
              Trusted by <span className="underline decoration-forest/40">10,000+</span> students across India
            </span>
            <img
              src="/images/trust-avatars.png"
              alt="Trusted Students"
              className="h-6 w-auto object-contain rounded-full"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs text-charcoal">
            <span className="text-amber-500 font-bold">★ 4.9/5</span>
            <span className="text-charcoal-400">from 2,000+ reviews</span>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-xs italic text-charcoal-400">
              “Pustak helped me save so much on my textbooks!” <span className="text-charcoal-500 font-medium">— A third year student</span>
            </p>
            <div className="flex items-center gap-1">
              <button
                className="w-6 h-6 rounded-full border border-warmGray-border flex items-center justify-center text-charcoal-400 hover:text-charcoal hover:bg-ivory"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                className="w-6 h-6 rounded-full border border-warmGray-border flex items-center justify-center text-charcoal-400 hover:text-charcoal hover:bg-ivory"
                aria-label="Next review"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED BOOKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-charcoal">
              Featured Books
            </h2>
            <p className="text-xs text-charcoal-400 mt-0.5">
              Popular books listed by students.
            </p>
          </div>
          <Link
            href="/explore"
            className="text-xs font-semibold text-forest hover:text-forest-600 flex items-center gap-1 group"
          >
            <span>View All Books</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {featuredBooks.map((b, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-warmGray-border p-3 flex flex-col justify-between hover:shadow-book-lg transition-all relative group"
            >
              {/* Top Row: Thumbnail and Heart */}
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <Link href={`/books/${b.id}`} className="block overflow-hidden rounded-md flex-shrink-0 shadow-2xs">
                  <img
                    src={b.cover}
                    alt={b.title}
                    className="w-12 h-16 sm:w-14 sm:h-18 object-cover rounded-md group-hover:scale-105 transition-transform"
                  />
                </Link>
                <button
                  className="p-1 text-charcoal-300 hover:text-red-500 transition-colors"
                  aria-label="Save to wishlist"
                >
                  <Heart className="w-4 h-4" />
                </button>
              </div>

              {/* Title & Author */}
              <div>
                <h3 className="font-serif font-bold text-xs text-charcoal line-clamp-1 group-hover:text-forest transition-colors">
                  <Link href={`/books/${b.id}`}>
                    {b.title}
                  </Link>
                </h3>
                <p className="text-[11px] text-charcoal-400 line-clamp-1 mt-0.5">
                  {b.author}
                </p>
              </div>

              {/* Bottom Tag & Price */}
              <div className="mt-3 pt-2 border-t border-warmGray-border/50 flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${b.tagColor}`}>
                  {b.tag}
                </span>
                <span className="text-xs font-bold text-charcoal">
                  {b.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CALL-TO-ACTION (CTA) BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF7EF] border border-[#E7E1D2] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xs">
          <div className="space-y-1.5 text-center md:text-left z-10">
            <h2 className="font-serif font-black text-xl sm:text-2xl text-charcoal">
              Ready to Share Knowledge?
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-400 max-w-lg leading-relaxed">
              List your books, find what you need, and be part of a community that believes in learning together.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 z-10">
            <Link
              href="/register"
              className="px-5 py-2.5 rounded-full bg-forest hover:bg-forest-600 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              Join Pustak
            </Link>
            <Link
              href="/dashboard/listings/new"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-ivory text-forest border border-forest/40 text-xs font-semibold shadow-2xs transition-colors flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4 text-forest" />
              <span>List a Book</span>
            </Link>
          </div>

          {/* Decorative Leaf Illustration */}
          <div className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 opacity-90 pointer-events-none">
            <img
              src="/images/cta-leaves.png"
              alt="Decorative leaf illustration"
              className="w-16 h-auto object-contain"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
