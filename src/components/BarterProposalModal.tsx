'use client';

import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { ArrowLeftRight, CheckCircle2, AlertCircle } from 'lucide-react';

interface BarterProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetListing: {
    id: string;
    title: string;
    author: string;
    coverImage?: string | null;
    ownerName: string;
    city: string;
  };
  onSuccess?: () => void;
}

export function BarterProposalModal({
  isOpen,
  onClose,
  targetListing,
  onSuccess,
}: BarterProposalModalProps) {
  const [myListings, setMyListings] = useState<any[]>([]);
  const [selectedListingId, setSelectedListingId] = useState<string>('');
  const [meetingNotes, setMeetingNotes] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setSuccess(false);
      // Fetch user's listings available for exchange
      fetch('/api/listings')
        .then((res) => res.json())
        .then((data) => {
          if (data.listings) {
            const available = data.listings.filter(
              (l: any) => l.status === 'ACTIVE' && l.listingType === 'EXCHANGE'
            );
            setMyListings(available);
            if (available.length > 0) {
              setSelectedListingId(available[0].id);
            }
          }
        })
        .catch(() => setError('Could not load your book listings'));
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedListingId) {
      setError('Please select a book from your library to offer in exchange');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/barter/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestedListingId: targetListing.id,
          offeredListingId: selectedListingId,
          meetingNotes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit proposal');
      }

      setSuccess(true);
      setTimeout(() => {
        onClose();
        if (onSuccess) onSuccess();
      }, 1800);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const selectedBook = myListings.find((l) => l.id === selectedListingId);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Propose a Book Barter"
      description={`Exchange one of your books with ${targetListing.ownerName} in ${targetListing.city}`}
      maxWidth="lg"
    >
      {success ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto animate-bounce" />
          <h4 className="text-xl font-serif font-bold text-charcoal">Barter Proposal Sent!</h4>
          <p className="text-sm text-charcoal-400 max-w-sm mx-auto">
            {targetListing.ownerName} has been notified. You can track this proposal in your Barter Dashboard.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Visual Barter Pair Preview */}
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
            <p className="text-xs font-semibold text-charcoal-400 uppercase tracking-wider text-center mb-3">
              Proposed Exchange
            </p>
            <div className="grid grid-cols-1 md:grid-cols-7 items-center gap-4 text-center">
              {/* Their Book */}
              <div className="md:col-span-3 p-3 bg-white rounded-lg border border-warmGray-border text-left">
                <span className="text-[10px] font-bold text-terracotta uppercase">Book You Want</span>
                <p className="font-serif font-bold text-sm text-charcoal truncate mt-1">{targetListing.title}</p>
                <p className="text-xs text-charcoal-400 truncate">by {targetListing.author}</p>
              </div>

              {/* Exchange Icon */}
              <div className="md:col-span-1 flex justify-center">
                <div className="p-2 bg-terracotta text-white rounded-full shadow">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

              {/* Your Book */}
              <div className="md:col-span-3 p-3 bg-white rounded-lg border border-warmGray-border text-left">
                <span className="text-[10px] font-bold text-forest uppercase">Book You Offer</span>
                {selectedBook ? (
                  <>
                    <p className="font-serif font-bold text-sm text-charcoal truncate mt-1">{selectedBook.book.title}</p>
                    <p className="text-xs text-charcoal-400 truncate">by {selectedBook.book.author}</p>
                  </>
                ) : (
                  <p className="text-xs text-amber-700 italic mt-1">Select a book below</p>
                )}
              </div>
            </div>
          </div>

          {/* Book Selection */}
          <div>
            <label className="block text-sm font-semibold text-charcoal mb-2">
              Select Book From Your Exchange Collection:
            </label>
            {myListings.length === 0 ? (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
                You don&apos;t have any books listed for exchange yet. You can list a book first from your dashboard.
              </div>
            ) : (
              <select
                value={selectedListingId}
                onChange={(e) => setSelectedListingId(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-warmGray-border rounded-lg text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              >
                {myListings.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.book.title} ({l.book.author}) - {l.condition}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Handover & Proposal Notes */}
          <div>
            <label className="block text-sm font-semibold text-charcoal mb-1">
              Handover Note (Optional):
            </label>
            <textarea
              value={meetingNotes}
              onChange={(e) => setMeetingNotes(e.target.value)}
              placeholder="e.g., We can meet at North Campus library or exchange via SpeedPost."
              rows={3}
              maxLength={500}
              className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-warmGray-border rounded-lg text-sm text-charcoal hover:bg-warmGray/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || myListings.length === 0}
              className="px-5 py-2 bg-terracotta text-white rounded-lg text-sm font-medium hover:bg-terracotta-600 disabled:opacity-50 transition-colors shadow"
            >
              {loading ? 'Submitting...' : 'Send Barter Request'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
