import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { BookCard } from '@/components/BookCard';
import { ArrowLeft, BookOpen } from 'lucide-react';

interface CategoryPageProps {
  params: { slug: string };
}

const CATEGORY_MAP: Record<string, { title: string; desc: string; banner: string }> = {
  'medical-neet': {
    title: 'Medical / NEET',
    desc: 'Biology NCERT at Fingertips, Physics for NEET, Organic Chemistry guides & Anatomy texts.',
    banner: '🩺 NEET & Medical Entrance Resources',
  },
  'engineering-jee': {
    title: 'Engineering / JEE',
    desc: 'Concepts of Physics by H.C. Verma, Irodov, Solomons & Fryhle Chemistry, and Cengage series.',
    banner: '📐 JEE Main, Advanced & Engineering Core Textbooks',
  },
  'upsc-civil-services': {
    title: 'UPSC / Civil Services',
    desc: 'M. Laxmikanth Indian Polity, Spectrum Modern History, GC Leong Geography & Ramesh Singh Economics.',
    banner: '🏛️ UPSC CSE, State PSC & Public Administration',
  },
  'college-textbooks': {
    title: 'College Textbooks',
    desc: 'Higher Engineering Mathematics (B.S. Grewal), Korth Database Systems, Microeconomics & Commerce.',
    banner: '📚 Undergraduate & Postgraduate Degree Textbooks',
  },
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = params;
  const meta = CATEGORY_MAP[slug] || {
    title: slug.replace(/-/g, ' ').toUpperCase(),
    desc: 'Community listed textbooks and reference guides.',
    banner: 'Academic Category',
  };

  const listings = await prisma.listing.findMany({
    where: {
      status: 'ACTIVE',
      book: {
        category: { contains: meta.title.split(' ')[0], mode: 'insensitive' },
      },
    },
    include: {
      book: true,
      user: { select: { name: true, college: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 text-xs text-charcoal-400 hover:text-forest transition-colors mb-4"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Categories</span>
        </Link>
        <span className="text-xs font-bold text-forest uppercase tracking-wider block">
          {meta.banner}
        </span>
        <h1 className="text-3xl font-serif font-black text-charcoal mt-1">{meta.title}</h1>
        <p className="text-sm text-charcoal-400 mt-2 max-w-2xl">{meta.desc}</p>
      </div>

      {listings.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-2xl border border-warmGray-border space-y-3">
          <BookOpen className="w-12 h-12 text-charcoal-300 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-charcoal">No Books Listed in this Category Yet</h3>
          <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
            Have books in {meta.title}? List them for exchange or rental to help your classmates.
          </p>
          <div className="pt-2">
            <Link
              href="/dashboard/listings/new"
              className="inline-block px-5 py-2.5 bg-forest text-white text-xs font-semibold rounded-xl hover:bg-forest-600 transition-colors shadow"
            >
              + List a Book in this Category
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {listings.map((l) => (
            <BookCard key={l.id} listing={l as any} />
          ))}
        </div>
      )}
    </div>
  );
}
