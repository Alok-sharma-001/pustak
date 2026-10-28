'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  BookOpen,
  Search,
  Menu,
  X,
  Bell,
  User,
  PlusCircle,
  Repeat,
  Calendar,
  LogOut,
  ShieldAlert,
} from 'lucide-react';

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setCurrentUser(data.user);
        // fetch unread notifications
        fetch('/api/notifications')
          .then((r) => r.json())
          .then((nd) => {
            if (nd.unreadCount !== undefined) setUnreadCount(nd.unreadCount);
          })
          .catch(() => {});
      } else {
        setCurrentUser(null);
      }
    } catch {
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    fetchSession();
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setCurrentUser(null);
    setUserDropdownOpen(false);
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-ivory/90 backdrop-blur-md border-b border-warmGray-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-forest flex items-center justify-center text-white shadow-sm group-hover:bg-forest-600 transition-colors">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif font-black text-xl tracking-tight text-forest block leading-none">
                BookLoop
              </span>
              <span className="text-[10px] text-charcoal-400 font-sans tracking-wider uppercase block mt-0.5">
                Community Library
              </span>
            </div>
          </Link>

          {/* Search Bar (Desktop) */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-md relative"
            role="search"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, NEET, JEE, UPSC, or ISBN..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-warmGray-border rounded-full text-sm text-charcoal placeholder-charcoal-400 focus:outline-none focus:ring-2 focus:ring-forest transition-all"
            />
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
          </form>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-charcoal-500">
            <Link
              href="/explore"
              className={`hover:text-forest transition-colors ${
                pathname === '/explore' ? 'text-forest font-semibold' : ''
              }`}
            >
              Explore
            </Link>
            <Link
              href="/how-it-works"
              className={`hover:text-forest transition-colors ${
                pathname === '/how-it-works' ? 'text-forest font-semibold' : ''
              }`}
            >
              How It Works
            </Link>
            <Link
              href="/safety"
              className={`hover:text-forest transition-colors ${
                pathname === '/safety' ? 'text-forest font-semibold' : ''
              }`}
            >
              Trust & Safety
            </Link>
            <Link
              href="/pricing"
              className={`hover:text-forest transition-colors ${
                pathname === '/pricing' ? 'text-forest font-semibold' : ''
              }`}
            >
              Plans
            </Link>
          </nav>

          {/* Actions & User Menu */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard/listings/new"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-forest text-white text-xs font-semibold hover:bg-forest-600 transition-colors shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List a Book</span>
            </Link>

            {currentUser ? (
              <div className="flex items-center gap-2 relative">
                {/* Notifications Button */}
                <Link
                  href="/dashboard/notifications"
                  className="p-2 rounded-lg text-charcoal-400 hover:text-charcoal hover:bg-warmGray/50 relative transition-colors"
                  aria-label={`Notifications (${unreadCount} unread)`}
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-terracotta text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Link>

                {/* Profile Pill Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-warmGray-border bg-white hover:bg-ivory transition-colors text-xs text-charcoal font-medium"
                    aria-expanded={userDropdownOpen}
                  >
                    <div className="w-6 h-6 rounded-full bg-forest-100 text-forest flex items-center justify-center font-bold text-xs">
                      {currentUser.name.charAt(0)}
                    </div>
                    <span className="max-w-[100px] truncate">{currentUser.name}</span>
                  </button>

                  {userDropdownOpen && (
                    <div
                      className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-book-lg border border-warmGray-border py-1 z-50 text-xs animate-fadeIn"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <div className="px-4 py-2 border-b border-warmGray-border">
                        <p className="font-semibold text-charcoal truncate">{currentUser.name}</p>
                        <p className="text-charcoal-400 truncate">{currentUser.email}</p>
                      </div>

                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2 px-4 py-2 text-charcoal hover:bg-ivory"
                      >
                        <User className="w-4 h-4 text-forest" />
                        Dashboard
                      </Link>
                      <Link
                        href="/dashboard/barter"
                        className="flex items-center gap-2 px-4 py-2 text-charcoal hover:bg-ivory"
                      >
                        <Repeat className="w-4 h-4 text-terracotta" />
                        Barter Matches & Requests
                      </Link>
                      <Link
                        href="/dashboard/rentals"
                        className="flex items-center gap-2 px-4 py-2 text-charcoal hover:bg-ivory"
                      >
                        <Calendar className="w-4 h-4 text-forest" />
                        Rentals & Active Borrowing
                      </Link>
                      <Link
                        href="/dashboard/library"
                        className="flex items-center gap-2 px-4 py-2 text-charcoal hover:bg-ivory"
                      >
                        <BookOpen className="w-4 h-4 text-forest" />
                        My Library & Wanted Books
                      </Link>

                      {currentUser.role === 'ADMIN' && (
                        <Link
                          href="/admin"
                          className="flex items-center gap-2 px-4 py-2 text-amber-900 bg-amber-50 hover:bg-amber-100 font-semibold"
                        >
                          <ShieldAlert className="w-4 h-4 text-amber-700" />
                          Admin Moderation
                        </Link>
                      )}

                      <div className="border-t border-warmGray-border my-1" />

                      <button
                        onClick={handleLogout}
                        className="w-full text-left flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-3 py-1.5 text-xs font-semibold text-charcoal hover:text-forest transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-3.5 py-1.5 rounded-lg bg-forest text-white text-xs font-semibold hover:bg-forest-600 transition-colors shadow-sm"
                >
                  Join BookLoop
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-warmGray/50"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-warmGray-border bg-ivory px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search textbooks, novels, notes..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-lg text-sm"
            />
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5" />
          </form>

          <nav className="flex flex-col space-y-2 pt-2 text-sm font-medium text-charcoal">
            <Link
              href="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-warmGray/40"
            >
              Explore All Books
            </Link>
            <Link
              href="/how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-warmGray/40"
            >
              How It Works (Barter & Rent)
            </Link>
            <Link
              href="/safety"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-warmGray/40"
            >
              Trust & Safety Guidelines
            </Link>
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-warmGray/40"
            >
              Student Subscription Plans
            </Link>
            <Link
              href="/dashboard/listings/new"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg bg-forest text-white text-center font-semibold"
            >
              + List a Book for Free
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
