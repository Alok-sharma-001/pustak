import React from 'react';
import Link from 'next/link';
import { BookOpen, ShieldCheck, Heart, Scale } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/90 pt-16 pb-12 border-t border-charcoal-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-charcoal-700">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-forest text-white flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-serif font-black text-2xl tracking-tight text-white">BookLoop</span>
            </div>
            <p className="text-sm text-charcoal-200 max-w-sm leading-relaxed">
              Read More. Spend Less. Share Knowledge. India&apos;s community-powered physical book barter, rental, and academic exchange network for students and book lovers.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-charcoal-300">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Verified Escrow
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Scale className="w-4 h-4 text-terracotta" />
                Zero Piracy Policy
              </span>
            </div>
          </div>

          {/* Marketplace Navigation */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2.5 text-xs text-charcoal-200">
              <li>
                <Link href="/explore" className="hover:text-terracotta transition-colors">
                  Browse All Books
                </Link>
              </li>
              <li>
                <Link href="/explore?type=EXCHANGE" className="hover:text-terracotta transition-colors">
                  Physical Barter Matches
                </Link>
              </li>
              <li>
                <Link href="/explore?type=RENT" className="hover:text-terracotta transition-colors">
                  Textbook Rentals
                </Link>
              </li>
              <li>
                <Link href="/explore?type=SALE" className="hover:text-terracotta transition-colors">
                  Second-hand Buy & Sell
                </Link>
              </li>
              <li>
                <Link href="/explore?type=DONATION" className="hover:text-terracotta transition-colors">
                  Free Lending & Donation
                </Link>
              </li>
            </ul>
          </div>

          {/* Exam Hubs */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-4">
              Exam Hubs
            </h4>
            <ul className="space-y-2.5 text-xs text-charcoal-200">
              <li>
                <Link href="/categories/medical-neet" className="hover:text-terracotta transition-colors">
                  NEET & Medical Sciences
                </Link>
              </li>
              <li>
                <Link href="/categories/engineering-jee" className="hover:text-terracotta transition-colors">
                  JEE Main & Advanced
                </Link>
              </li>
              <li>
                <Link href="/categories/upsc-civil-services" className="hover:text-terracotta transition-colors">
                  UPSC CSE & State PSC
                </Link>
              </li>
              <li>
                <Link href="/categories/college-textbooks" className="hover:text-terracotta transition-colors">
                  B.Tech & University Textbooks
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-terracotta transition-colors">
                  Student Subscription Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust, Safety & Legal */}
          <div>
            <h4 className="font-serif font-bold text-sm text-white uppercase tracking-wider mb-4">
              Trust & Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-charcoal-200">
              <li>
                <Link href="/how-it-works" className="hover:text-terracotta transition-colors">
                  How BookLoop Works
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-terracotta transition-colors">
                  Safe Exchange Guidelines
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="hover:text-terracotta transition-colors">
                  Copyright & Takedown
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-terracotta transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-terracotta transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-400 gap-4">
          <p>© {new Date().getFullYear()} BookLoop Community. Built for students across India.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-current" /> for affordable education
          </p>
        </div>
      </div>
    </footer>
  );
}
