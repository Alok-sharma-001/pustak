'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';

export default function RentalsDashboardPage() {
  const [asRenter, setAsRenter] = useState<any[]>([]);
  const [asOwner, setAsOwner] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchRentals = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/rentals');
      const data = await res.json();
      if (data.asRenter) setAsRenter(data.asRenter);
      if (data.asOwner) setAsOwner(data.asOwner);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const handleAction = async (id: string, action: string, deductionAmount?: number, deductionReason?: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/rentals/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, deductionAmount, deductionReason }),
      });
      if (res.ok) {
        await fetchRentals();
      } else {
        const d = await res.json();
        alert(d.error || 'Action failed');
      }
    } catch {
      alert('Network error');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-serif font-black text-charcoal">My Textbook Rentals</h1>
        <p className="text-xs text-charcoal-400 mt-1">
          Track semester borrow periods, handover milestones, and refundable security deposit settlements.
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-charcoal-400">Loading rentals...</div>
      ) : (
        <div className="space-y-8">
          {/* Section 1: Books You Rented */}
          <section className="space-y-4">
            <h2 className="text-sm font-serif font-bold text-charcoal uppercase tracking-wider">
              Books You Are Borrowing / Rented ({asRenter.length})
            </h2>

            {asRenter.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-warmGray-border text-xs text-charcoal-400">
                You haven&apos;t rented any books yet.{' '}
                <Link href="/explore?type=RENT" className="text-forest font-semibold hover:underline">
                  Browse available textbooks for rent →
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {asRenter.map((rental) => (
                  <div
                    key={rental.id}
                    className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-charcoal">
                        Book Owner: <strong className="text-forest">{rental.listing.user.name}</strong> ({rental.listing.user.city})
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] bg-forest-50 text-forest border border-forest-200">
                        {rental.status}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-ivory rounded-xl border border-warmGray-border gap-2">
                      <div>
                        <p className="font-serif font-bold text-charcoal text-sm">{rental.listing.book.title}</p>
                        <p className="text-xs text-charcoal-400">by {rental.listing.book.author}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-forest">₹{rental.totalAmount.toFixed(2)}</span>
                        <span className="block text-[10px] text-charcoal-400">
                          (Includes ₹{rental.depositAmount} refundable deposit)
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-charcoal-500">
                      <div>
                        <span className="text-charcoal-400 block">Start Date:</span>
                        <strong>{new Date(rental.startDate).toLocaleDateString()}</strong>
                      </div>
                      <div>
                        <span className="text-charcoal-400 block">Return Due Date:</span>
                        <strong>{new Date(rental.endDate).toLocaleDateString()}</strong>
                      </div>
                      <div>
                        <span className="text-charcoal-400 block">Deposit Status:</span>
                        {rental.status === 'DEPOSIT_SETTLED' ? (
                          <span className="text-emerald-700 font-bold">
                            ₹{rental.depositRefundedAmount} Refunded
                          </span>
                        ) : (
                          <span className="text-amber-700 font-medium">Held in Escrow</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-warmGray-border">
                      {rental.status === 'ACTIVE' && (
                        <button
                          onClick={() => handleAction(rental.id, 'REQUEST_RETURN')}
                          disabled={actionLoading === rental.id}
                          className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600 transition-colors shadow-sm"
                        >
                          I Have Returned / Shipped the Book
                        </button>
                      )}

                      {rental.status === 'RETURN_REQUESTED' && (
                        <span className="text-amber-700 font-medium italic">
                          Awaiting owner confirmation of book return
                        </span>
                      )}

                      {rental.status === 'DEPOSIT_SETTLED' && (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Rental Completed & Deposit Returned</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Section 2: Books You Rented Out */}
          <section className="space-y-4">
            <h2 className="text-sm font-serif font-bold text-charcoal uppercase tracking-wider">
              Books You Rented Out ({asOwner.length})
            </h2>

            {asOwner.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-warmGray-border text-xs text-charcoal-400">
                None of your listed books are currently on rental.
              </div>
            ) : (
              <div className="space-y-4">
                {asOwner.map((rental) => (
                  <div
                    key={rental.id}
                    className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-charcoal">
                        Renter: <strong className="text-forest">{rental.renter.name}</strong> ({rental.renter.city})
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] bg-forest-50 text-forest border border-forest-200">
                        {rental.status}
                      </span>
                    </div>

                    <div className="p-3 bg-ivory rounded-xl border border-warmGray-border">
                      <p className="font-serif font-bold text-charcoal text-sm">{rental.listing.book.title}</p>
                      <p className="text-xs text-charcoal-400">
                        Rental Fee to Earn: <strong>₹{rental.rentalFee.toFixed(2)}</strong> • Held Deposit: ₹{rental.depositAmount}
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-warmGray-border">
                      {rental.status === 'REQUESTED' && (
                        <>
                          <button
                            onClick={() => handleAction(rental.id, 'CANCEL')}
                            disabled={actionLoading === rental.id}
                            className="px-3 py-1.5 border border-warmGray-border rounded-lg text-charcoal hover:bg-red-50"
                          >
                            Decline
                          </button>
                          <button
                            onClick={() => handleAction(rental.id, 'APPROVE')}
                            disabled={actionLoading === rental.id}
                            className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600 shadow-sm"
                          >
                            Approve Booking Request
                          </button>
                        </>
                      )}

                      {rental.status === 'APPROVED' && (
                        <button
                          onClick={() => handleAction(rental.id, 'CONFIRM_HANDOVER')}
                          disabled={actionLoading === rental.id}
                          className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600"
                        >
                          Confirm Physical Handover
                        </button>
                      )}

                      {rental.status === 'RETURN_REQUESTED' && (
                        <button
                          onClick={() => handleAction(rental.id, 'CONFIRM_RETURN')}
                          disabled={actionLoading === rental.id}
                          className="px-4 py-1.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 shadow-sm"
                        >
                          Confirm Book Return Receipt
                        </button>
                      )}

                      {rental.status === 'RETURNED' && (
                        <button
                          onClick={() => handleAction(rental.id, 'SETTLE_DEPOSIT', 0)}
                          disabled={actionLoading === rental.id}
                          className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600 shadow-sm"
                        >
                          Release Full Deposit Refund (₹{rental.depositAmount})
                        </button>
                      )}

                      {rental.status === 'DEPOSIT_SETTLED' && (
                        <span className="text-emerald-700 font-bold">Deposit Settled</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
