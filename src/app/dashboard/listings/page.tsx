'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ListingTypeBadge, ConditionBadge } from '@/components/Badge';
import { PlusCircle, BookOpen, Pause, Play, Archive, Eye } from 'lucide-react';

export default function MyListingsPage() {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/listings');
      const data = await res.json();
      if (data.listings) setListings(data.listings);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    try {
      const res = await fetch(`/api/listings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) fetchListings();
    } catch (err) {
      console.error(err);
    }
  };

  const handleArchive = async (id: string) => {
    if (!confirm('Are you sure you want to archive this book listing?')) return;
    try {
      const res = await fetch(`/api/listings/${id}`, { method: 'DELETE' });
      if (res.ok) fetchListings();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-black text-charcoal">My Book Listings</h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Manage your physical copies offered for exchange, rental, sale, or free lending
          </p>
        </div>

        <Link
          href="/dashboard/listings/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-forest text-white rounded-xl text-xs font-semibold hover:bg-forest-600 transition-colors shadow-sm self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Create New Listing</span>
        </Link>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-charcoal-400">Loading your listings...</div>
      ) : listings.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-2xl border border-warmGray-border space-y-3">
          <BookOpen className="w-12 h-12 text-charcoal-300 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-charcoal">You Have No Listings Yet</h3>
          <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
            List a textbook or reference manual to unlock barter swaps and earn rental income.
          </p>
          <div className="pt-2">
            <Link
              href="/dashboard/listings/new"
              className="inline-block px-5 py-2.5 bg-forest text-white text-xs font-semibold rounded-xl hover:bg-forest-600 transition-colors shadow"
            >
              List Your First Book
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((l) => (
            <div
              key={l.id}
              className="bg-white p-5 rounded-2xl border border-warmGray-border shadow-book flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-16 bg-warmGray/40 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {l.book.coverImage || l.images?.[0] ? (
                    <img
                      src={l.book.coverImage || l.images[0]}
                      alt={l.book.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <BookOpen className="w-5 h-5 text-charcoal-300" />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ListingTypeBadge type={l.listingType} />
                    <ConditionBadge condition={l.condition} />
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        l.status === 'ACTIVE'
                          ? 'bg-emerald-50 text-emerald-800'
                          : l.status === 'COMMITTED'
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {l.status}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-sm text-charcoal line-clamp-1">
                    {l.book.title}
                  </h3>
                  <p className="text-charcoal-400">
                    by {l.book.author} • {l.city}, {l.state}
                  </p>
                  <p className="text-charcoal-500 font-semibold">
                    {l.listingType === 'SALE' && `Price: ₹${l.askingPrice}`}
                    {l.listingType === 'RENT' && `Rate: ₹${l.rentalRateDaily}/day (Deposit: ₹${l.depositAmount || 0})`}
                    {l.listingType === 'EXCHANGE' && 'Swap with Wanted Books'}
                    {(l.listingType === 'FREE_LENDING' || l.listingType === 'DONATION') && 'Free Community Access'}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <Link
                  href={`/books/${l.id}`}
                  className="p-2 text-charcoal-400 hover:text-charcoal hover:bg-ivory rounded-lg transition-colors border border-warmGray-border"
                  title="View Public Page"
                >
                  <Eye className="w-4 h-4" />
                </Link>

                {l.status !== 'ARCHIVED' && (
                  <button
                    onClick={() => toggleStatus(l.id, l.status)}
                    className="p-2 text-charcoal-400 hover:text-charcoal hover:bg-ivory rounded-lg transition-colors border border-warmGray-border"
                    title={l.status === 'ACTIVE' ? 'Pause Listing' : 'Activate Listing'}
                  >
                    {l.status === 'ACTIVE' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                )}

                {l.status !== 'ARCHIVED' && (
                  <button
                    onClick={() => handleArchive(l.id)}
                    className="p-2 text-charcoal-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-warmGray-border"
                    title="Archive Listing"
                  >
                    <Archive className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
