'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ListingTypeBadge, ConditionBadge } from '@/components/Badge';
import { BarterProposalModal } from '@/components/BarterProposalModal';
import { RentalCalculatorModal } from '@/components/RentalCalculatorModal';
import { BuyCheckoutModal } from '@/components/BuyCheckoutModal';
import { ReportModal } from '@/components/ReportModal';
import { BookCard } from '@/components/BookCard';
import {
  MapPin,
  Calendar,
  BookOpen,
  Repeat,
  ShoppingBag,
  Clock,
  MessageSquare,
  Flag,
  ShieldCheck,
  CheckCircle,
  ArrowLeft,
  Share2,
} from 'lucide-react';

export default function BookDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [listing, setListing] = useState<any>(null);
  const [relatedListings, setRelatedListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modals
  const [barterModalOpen, setBarterModalOpen] = useState(false);
  const [rentalModalOpen, setRentalModalOpen] = useState(false);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`/api/books/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Listing not found');
        return res.json();
      })
      .then((data) => {
        setListing(data.listing);
        setRelatedListings(data.relatedListings || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleStartMessage = async () => {
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientId: listing.user.id,
          listingId: listing.id,
          content: `Hi ${listing.user.name}, I am interested in your listing "${listing.book.title}". Is it still available?`,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push(`/dashboard/messages?conversationId=${data.conversationId}`);
      } else {
        router.push('/login');
      }
    } catch {
      router.push('/login');
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 animate-pulse space-y-6">
        <div className="h-6 w-32 bg-warmGray/60 rounded" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="h-96 bg-warmGray/60 rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-warmGray/60 rounded w-3/4" />
            <div className="h-4 bg-warmGray/60 rounded w-1/2" />
            <div className="h-32 bg-warmGray/60 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
        <BookOpen className="w-16 h-16 text-charcoal-300 mx-auto" />
        <h2 className="text-2xl font-serif font-bold text-charcoal">Book Listing Not Found</h2>
        <p className="text-sm text-charcoal-400">
          This listing may have been completed, archived by the owner, or does not exist.
        </p>
        <Link
          href="/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-white text-sm font-semibold rounded-xl"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
      </div>
    );
  }

  const coverImage = listing.images?.[0] || listing.book.coverImage;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between text-xs text-charcoal-400">
        <Link href="/explore" className="flex items-center gap-1.5 hover:text-forest transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Explore</span>
        </Link>
        <button
          onClick={handleShare}
          className="flex items-center gap-1 hover:text-charcoal px-2.5 py-1 rounded bg-white border border-warmGray-border transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{copied ? 'Link Copied!' : 'Share Listing'}</span>
        </button>
      </div>

      {/* Main Listing View */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Book Cover Image */}
        <div className="md:col-span-5 bg-white p-4 rounded-2xl border border-warmGray-border shadow-book">
          <div className="relative aspect-[3/4] bg-warmGray/30 rounded-xl overflow-hidden flex items-center justify-center">
            {coverImage ? (
              <img
                src={coverImage}
                alt={listing.book.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <BookOpen className="w-16 h-16 text-forest/40" />
            )}
            <div className="absolute top-3 left-3">
              <ListingTypeBadge type={listing.listingType} />
            </div>
          </div>
        </div>

        {/* Listing Details & Transaction Actions */}
        <div className="md:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-forest uppercase tracking-wider">
                {listing.book.category}
              </span>
              <span className="text-charcoal-300">•</span>
              <ConditionBadge condition={listing.condition} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-black text-charcoal leading-snug">
              {listing.book.title}
            </h1>
            <p className="text-sm sm:text-base text-charcoal-500 mt-1">
              by <span className="font-semibold text-charcoal">{listing.book.author}</span>
            </p>
          </div>

          {/* Transaction Action Card */}
          <div className="p-6 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4">
            {listing.listingType === 'EXCHANGE' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-charcoal-400 uppercase">Transaction Type</span>
                  <span className="text-xs font-bold text-terracotta bg-terracotta-50 px-2.5 py-1 rounded-full border border-terracotta-100">
                    Physical Book Barter
                  </span>
                </div>
                <p className="text-xs text-charcoal-500 leading-relaxed">
                  Offer a book from your library in exchange for this copy. No cash required.
                </p>
                <button
                  onClick={() => setBarterModalOpen(true)}
                  className="w-full py-3 bg-terracotta text-white font-semibold rounded-xl text-sm hover:bg-terracotta-600 transition-colors shadow flex items-center justify-center gap-2"
                >
                  <Repeat className="w-4 h-4" />
                  <span>Propose Book Exchange</span>
                </button>
              </div>
            )}

            {listing.listingType === 'RENT' && (
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-serif font-bold text-forest">
                      ₹{listing.rentalRateDaily}
                    </span>
                    <span className="text-xs text-charcoal-400"> / day</span>
                  </div>
                  <span className="text-xs text-charcoal-500">
                    Deposit: <strong className="text-charcoal">₹{listing.depositAmount || 0}</strong> (Refundable)
                  </span>
                </div>
                <p className="text-xs text-charcoal-400">
                  Rental range: {listing.rentalPeriodDaysMin || 7} to {listing.rentalPeriodDaysMax || 90} days.
                </p>
                <button
                  onClick={() => setRentalModalOpen(true)}
                  className="w-full py-3 bg-forest text-white font-semibold rounded-xl text-sm hover:bg-forest-600 transition-colors shadow flex items-center justify-center gap-2"
                >
                  <Clock className="w-4 h-4" />
                  <span>Calculate & Rent Book</span>
                </button>
              </div>
            )}

            {listing.listingType === 'SALE' && (
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-serif font-bold text-forest">
                    ₹{listing.askingPrice}
                  </span>
                  <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium">
                    Verified Seller Price
                  </span>
                </div>
                <button
                  onClick={() => setBuyModalOpen(true)}
                  className="w-full py-3 bg-forest text-white font-semibold rounded-xl text-sm hover:bg-forest-600 transition-colors shadow flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Buy Second-Hand Book</span>
                </button>
              </div>
            )}

            {(listing.listingType === 'FREE_LENDING' || listing.listingType === 'DONATION') && (
              <div className="space-y-3">
                <div className="text-emerald-700 font-serif font-bold text-lg">
                  Free Student Community Lending
                </div>
                <p className="text-xs text-charcoal-400">
                  The owner has generously made this textbook available at zero cost to assist peer students.
                </p>
                <button
                  onClick={handleStartMessage}
                  className="w-full py-3 bg-emerald-600 text-white font-semibold rounded-xl text-sm hover:bg-emerald-700 transition-colors shadow flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Request Free Book via Chat</span>
                </button>
              </div>
            )}

            {/* Direct message button */}
            <div className="pt-2 border-t border-warmGray-border flex items-center justify-between text-xs">
              <button
                onClick={handleStartMessage}
                className="text-forest font-semibold hover:underline flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message Owner Directly</span>
              </button>

              <button
                onClick={() => setReportModalOpen(true)}
                className="text-charcoal-400 hover:text-red-600 flex items-center gap-1"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Report</span>
              </button>
            </div>
          </div>

          {/* Book Metadata Table */}
          <div className="p-4 bg-white rounded-xl border border-warmGray-border text-xs space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <span className="text-charcoal-400">ISBN:</span>
              <span className="font-mono font-medium text-charcoal">{listing.book.isbn || 'Not specified'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-charcoal-400">Edition / Publisher:</span>
              <span className="text-charcoal font-medium">
                {listing.book.edition || 'Standard'} • {listing.book.publisher || 'Academic Press'}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-charcoal-400">Language:</span>
              <span className="text-charcoal font-medium">{listing.book.language}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="text-charcoal-400">Physical Location:</span>
              <span className="text-charcoal font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-forest" />
                {listing.city}, {listing.state}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-serif font-bold text-sm text-charcoal">Owner&apos;s Description</h3>
            <p className="text-xs sm:text-sm text-charcoal-500 leading-relaxed bg-white p-4 rounded-xl border border-warmGray-border whitespace-pre-line">
              {listing.description}
            </p>
          </div>

          {/* Owner Profile Snippet */}
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-forest-100 text-forest font-bold flex items-center justify-center text-sm">
                {listing.user.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xs font-bold text-charcoal">{listing.user.name}</h4>
                <p className="text-[11px] text-charcoal-400">
                  {listing.user.college || 'Verified Student'} • {listing.user.city || listing.city}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-forest font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Member</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Books in this Category */}
      {relatedListings.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-warmGray-border">
          <h2 className="text-xl font-serif font-bold text-charcoal">
            More in {listing.book.category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedListings.map((rel) => (
              <BookCard key={rel.id} listing={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Modals */}
      <BarterProposalModal
        isOpen={barterModalOpen}
        onClose={() => setBarterModalOpen(false)}
        targetListing={{
          id: listing.id,
          title: listing.book.title,
          author: listing.book.author,
          coverImage: coverImage,
          ownerName: listing.user.name,
          city: listing.city,
        }}
      />

      {listing.rentalRateDaily && (
        <RentalCalculatorModal
          isOpen={rentalModalOpen}
          onClose={() => setRentalModalOpen(false)}
          listing={{
            id: listing.id,
            rentalRateDaily: listing.rentalRateDaily,
            depositAmount: listing.depositAmount || 0,
            rentalPeriodDaysMin: listing.rentalPeriodDaysMin,
            rentalPeriodDaysMax: listing.rentalPeriodDaysMax,
            book: listing.book,
            user: listing.user,
          }}
        />
      )}

      {listing.askingPrice && (
        <BuyCheckoutModal
          isOpen={buyModalOpen}
          onClose={() => setBuyModalOpen(false)}
          listing={{
            id: listing.id,
            askingPrice: listing.askingPrice,
            book: listing.book,
            user: listing.user,
          }}
        />
      )}

      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        listingId={listing.id}
        title={listing.book.title}
      />
    </div>
  );
}
