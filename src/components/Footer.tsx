import React from 'react';
import Link from 'next/link';
import { BookOpen, Heart, Instagram, Youtube, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-warmGray-border pt-12 pb-8 text-charcoal-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-10 border-b border-warmGray-border/60">
          {/* Brand Info */}
          <div className="col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-forest text-white flex items-center justify-center font-bold shadow-xs">
                <BookOpen className="w-4 h-4" />
              </div>
              <span className="font-serif font-black text-xl tracking-tight text-charcoal">
                Pustak
              </span>
            </Link>
            <p className="text-xs text-charcoal-400 max-w-xs leading-relaxed">
              A student community for books, notes and a better tomorrow.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-xs text-charcoal uppercase tracking-wider mb-3">
              Product
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/explore" className="hover:text-forest transition-colors">
                  Explore Books
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-forest transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-forest transition-colors">
                  Trust & Safety
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-forest transition-colors">
                  Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-semibold text-xs text-charcoal uppercase tracking-wider mb-3">
              Community
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/explore" className="hover:text-forest transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-forest transition-colors">
                  Student Stories
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-forest transition-colors">
                  Campus Ambassadors
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-forest transition-colors">
                  Become a Volunteer
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-xs text-charcoal uppercase tracking-wider mb-3">
              Support
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/how-it-works" className="hover:text-forest transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-forest transition-colors">
                  Report an Issue
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-forest transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-forest transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-xs text-charcoal uppercase tracking-wider mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/privacy" className="hover:text-forest transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-forest transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-forest transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-forest transition-colors">
                  Community Guidelines
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Social & Copyright row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-charcoal-400 gap-4">
          <div className="flex items-center gap-4">
            <span className="font-medium text-charcoal-500">Follow Us</span>
            <div className="flex items-center gap-2.5 text-forest">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded-md bg-forest-50 hover:bg-forest-100 flex items-center justify-center transition-colors">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded-md bg-forest-50 hover:bg-forest-100 flex items-center justify-center transition-colors">
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded-md bg-forest-50 hover:bg-forest-100 flex items-center justify-center transition-colors">
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-6 h-6 rounded-md bg-forest-50 hover:bg-forest-100 flex items-center justify-center transition-colors">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-right">
            <span className="flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> for students in India
            </span>
            <span>© 2025 Pustak. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
