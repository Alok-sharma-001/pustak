'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Repeat,
  Calendar,
  ShoppingBag,
  PlusCircle,
  Sparkles,
  ArrowRight,
  Bell,
  CheckCircle2,
} from 'lucide-react';

export default function DashboardOverviewPage() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    listingsCount: 0,
    bartersCount: 0,
    rentalsCount: 0,
    ordersCount: 0,
  });
  const [matches, setMatches] = useState<any[]>([]);
  const [recentNotifications, setRecentNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/auth/me').then((r) => r.json()),
      fetch('/api/listings').then((r) => r.json()),
      fetch('/api/barter/requests').then((r) => r.json()),
      fetch('/api/barter/matches').then((r) => r.json()),
      fetch('/api/rentals').then((r) => r.json()),
      fetch('/api/orders').then((r) => r.json()),
      fetch('/api/notifications').then((r) => r.json()),
    ])
      .then(([meData, listingsData, barterData, matchData, rentalData, orderData, notifData]) => {
        if (meData.user) setUser(meData.user);
        setStats({
          listingsCount: listingsData.listings?.length || 0,
          bartersCount:
            (barterData.receivedRequests?.length || 0) + (barterData.sentRequests?.length || 0),
          rentalsCount:
            (rentalData.asRenter?.length || 0) + (rentalData.asOwner?.length || 0),
          ordersCount:
            (orderData.ordersAsBuyer?.length || 0) + (orderData.ordersAsSeller?.length || 0),
        });
        if (matchData.matches) setMatches(matchData.matches.slice(0, 3));
        if (notifData.notifications) setRecentNotifications(notifData.notifications.slice(0, 4));
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-xs text-charcoal-400">Loading overview...</div>;
  }

  const reciprocalMatches = matches.filter((m) => m.matchType === 'RECIPROCAL');

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white p-6 rounded-2xl border border-warmGray-border shadow-book flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-forest uppercase tracking-wider">
            {user?.college || 'Student Member'} • {user?.examFocus || 'Academic Marketplace'}
          </span>
          <h1 className="text-2xl font-serif font-black text-charcoal mt-1">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Track your book exchanges, rental agreements, and wanted books.
          </p>
        </div>

        <Link
          href="/dashboard/listings/new"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-forest text-white rounded-xl text-xs font-semibold hover:bg-forest-600 transition-colors shadow-sm self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>List a Book</span>
        </Link>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/dashboard/listings"
          className="bg-white p-4 rounded-xl border border-warmGray-border hover:shadow-book transition-all"
        >
          <div className="flex items-center justify-between text-charcoal-400 mb-2">
            <span className="text-xs font-semibold">My Listings</span>
            <BookOpen className="w-4 h-4 text-forest" />
          </div>
          <span className="text-2xl font-serif font-bold text-charcoal">{stats.listingsCount}</span>
          <span className="block text-[11px] text-charcoal-400 mt-0.5">Active & archived</span>
        </Link>

        <Link
          href="/dashboard/barter"
          className="bg-white p-4 rounded-xl border border-warmGray-border hover:shadow-book transition-all"
        >
          <div className="flex items-center justify-between text-charcoal-400 mb-2">
            <span className="text-xs font-semibold">Barter Proposals</span>
            <Repeat className="w-4 h-4 text-terracotta" />
          </div>
          <span className="text-2xl font-serif font-bold text-charcoal">{stats.bartersCount}</span>
          <span className="block text-[11px] text-charcoal-400 mt-0.5">Sent & received</span>
        </Link>

        <Link
          href="/dashboard/rentals"
          className="bg-white p-4 rounded-xl border border-warmGray-border hover:shadow-book transition-all"
        >
          <div className="flex items-center justify-between text-charcoal-400 mb-2">
            <span className="text-xs font-semibold">Rentals</span>
            <Calendar className="w-4 h-4 text-forest" />
          </div>
          <span className="text-2xl font-serif font-bold text-charcoal">{stats.rentalsCount}</span>
          <span className="block text-[11px] text-charcoal-400 mt-0.5">Active & historical</span>
        </Link>

        <Link
          href="/dashboard/orders"
          className="bg-white p-4 rounded-xl border border-warmGray-border hover:shadow-book transition-all"
        >
          <div className="flex items-center justify-between text-charcoal-400 mb-2">
            <span className="text-xs font-semibold">Book Orders</span>
            <ShoppingBag className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-2xl font-serif font-bold text-charcoal">{stats.ordersCount}</span>
          <span className="block text-[11px] text-charcoal-400 mt-0.5">Purchases & sales</span>
        </Link>
      </div>

      {/* Reciprocal Barter Engine Match Highlights */}
      {reciprocalMatches.length > 0 && (
        <section className="bg-gradient-to-r from-terracotta-50 to-ivory p-6 rounded-2xl border border-terracotta-200 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-terracotta" />
              <h2 className="font-serif font-bold text-base text-charcoal">
                Reciprocal Barter Matches Discovered!
              </h2>
            </div>
            <Link
              href="/dashboard/barter"
              className="text-xs font-semibold text-terracotta hover:underline flex items-center gap-1"
            >
              <span>View All Matches</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reciprocalMatches.map((m, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-xl border border-warmGray-border shadow-sm space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                    🌟 100% Reciprocal Match
                  </span>
                  <span className="text-charcoal-400">{m.targetListing.city}</span>
                </div>
                <p className="font-semibold text-charcoal text-sm">
                  {m.targetListing.title} <span className="font-normal text-charcoal-400">by {m.targetListing.author}</span>
                </p>
                <p className="text-[11px] text-charcoal-500">
                  {m.targetListing.owner.name} has this book and wants your &quot;{m.reciprocalListing?.title}&quot;!
                </p>
                <Link
                  href={`/books/${m.targetListing.id}`}
                  className="inline-block mt-1 font-semibold text-forest hover:underline"
                >
                  Inspect & Propose Swap →
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent In-App Activity & Notifications */}
      <section className="bg-white p-6 rounded-2xl border border-warmGray-border shadow-book space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif font-bold text-base text-charcoal">Recent Notifications & Activity</h2>
          <Link href="/dashboard/notifications" className="text-xs font-semibold text-forest hover:underline">
            View All
          </Link>
        </div>

        {recentNotifications.length === 0 ? (
          <p className="text-xs text-charcoal-400 italic">No recent notifications</p>
        ) : (
          <div className="space-y-3">
            {recentNotifications.map((notif) => (
              <div
                key={notif.id}
                className="p-3 bg-ivory rounded-xl border border-warmGray-border flex items-start gap-3 text-xs"
              >
                <div className="p-1.5 bg-white rounded-lg border border-warmGray-border text-forest">
                  <Bell className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-charcoal">{notif.title}</span>
                    <span className="text-[10px] text-charcoal-400">
                      {new Date(notif.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-charcoal-500 mt-0.5">{notif.message}</p>
                  {notif.link && (
                    <Link href={notif.link} className="inline-block mt-1 text-[11px] font-semibold text-forest hover:underline">
                      View details →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
