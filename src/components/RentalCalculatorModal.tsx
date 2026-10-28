'use client';

import React, { useState, useId } from 'react';
import { Modal } from './Modal';
import { calculateRentalPricing } from '@/lib/services/rentals';
import { Calendar, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

interface RentalCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: {
    id: string;
    rentalRateDaily: number;
    depositAmount: number;
    rentalPeriodDaysMin?: number | null;
    rentalPeriodDaysMax?: number | null;
    book: {
      title: string;
      author: string;
    };
    user: {
      name: string;
      city: string;
    };
  };
  onSuccess?: () => void;
}

export function RentalCalculatorModal({
  isOpen,
  onClose,
  listing,
  onSuccess,
}: RentalCalculatorModalProps) {
  const startDateId = useId();
  const endDateId = useId();

  // Default to 14 days from tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultEnd = new Date(tomorrow);
  defaultEnd.setDate(defaultEnd.getDate() + (listing.rentalPeriodDaysMin || 14));

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const [startDateStr, setStartDateStr] = useState(formatDate(tomorrow));
  const [endDateStr, setEndDateStr] = useState(formatDate(defaultEnd));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Compute live breakdown
  let breakdown = null;
  let calculationError = null;

  try {
    const start = new Date(startDateStr);
    const end = new Date(endDateStr);
    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start) {
      breakdown = calculateRentalPricing(
        listing.rentalRateDaily,
        listing.depositAmount || 0,
        start,
        end
      );

      if (listing.rentalPeriodDaysMin && breakdown.days < listing.rentalPeriodDaysMin) {
        calculationError = `Minimum rental duration is ${listing.rentalPeriodDaysMin} days`;
      } else if (listing.rentalPeriodDaysMax && breakdown.days > listing.rentalPeriodDaysMax) {
        calculationError = `Maximum rental duration is ${listing.rentalPeriodDaysMax} days`;
      }
    }
  } catch (err: any) {
    calculationError = err.message;
  }

  const handleRent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (calculationError || !breakdown) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/rentals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: listing.id,
          startDate: startDateStr,
          endDate: endDateStr,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to request rental');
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

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Rent this Book"
      description={`Rental terms and fee breakdown for "${listing.book.title}"`}
      maxWidth="md"
    >
      {success ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-14 h-14 text-forest mx-auto animate-bounce" />
          <h4 className="text-xl font-serif font-bold text-charcoal">Rental Requested!</h4>
          <p className="text-sm text-charcoal-400 max-w-sm mx-auto">
            {listing.user.name} has received your request. Once confirmed, you can settle payment securely via Razorpay.
          </p>
        </div>
      ) : (
        <form onSubmit={handleRent} className="space-y-5">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Date Range Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={startDateId} className="block text-xs font-semibold text-charcoal mb-1">
                Start Date
              </label>
              <div className="relative">
                <input
                  id={startDateId}
                  type="date"
                  value={startDateStr}
                  min={formatDate(new Date())}
                  onChange={(e) => setStartDateStr(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-lg text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                  required
                />
                <Calendar className="w-4 h-4 text-charcoal-400 absolute left-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div>
              <label htmlFor={endDateId} className="block text-xs font-semibold text-charcoal mb-1">
                Return Date
              </label>
              <div className="relative">
                <input
                  id={endDateId}
                  type="date"
                  value={endDateStr}
                  min={startDateStr}
                  onChange={(e) => setEndDateStr(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-lg text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                  required
                />
                <Calendar className="w-4 h-4 text-charcoal-400 absolute left-3 top-3 pointer-events-none" />
              </div>
            </div>
          </div>

          {calculationError && (
            <p className="text-xs text-amber-700 font-medium bg-amber-50 p-2.5 rounded border border-amber-200">
              {calculationError}
            </p>
          )}

          {/* Transparent Price Breakdown */}
          {breakdown && !calculationError && (
            <div className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-2 text-sm">
              <div className="flex justify-between text-charcoal-500">
                <span>Rental Duration</span>
                <span className="font-semibold text-charcoal">{breakdown.days} days</span>
              </div>
              <div className="flex justify-between text-charcoal-500">
                <span>
                  Rental Fee (₹{breakdown.dailyRate}/day × {breakdown.days} days)
                </span>
                <span className="font-semibold text-charcoal">₹{breakdown.rentalFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-charcoal-500">
                <span className="flex items-center gap-1">
                  Refundable Security Deposit
                  <ShieldCheck className="w-3.5 h-3.5 text-forest" />
                </span>
                <span className="font-semibold text-charcoal">₹{breakdown.depositAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-charcoal-500">
                <span>Platform Maintenance Fee (5%)</span>
                <span className="font-semibold text-charcoal">₹{breakdown.serviceFee.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-warmGray-border flex justify-between text-base font-bold text-forest">
                <span>Total Payable</span>
                <span>₹{breakdown.totalAmount.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-charcoal-400 pt-1">
                * The ₹{breakdown.depositAmount.toFixed(2)} deposit is refunded directly upon prompt, undamaged return of the book.
              </p>
            </div>
          )}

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
              disabled={loading || !breakdown || Boolean(calculationError)}
              className="px-5 py-2 bg-forest text-white rounded-lg text-sm font-medium hover:bg-forest-600 disabled:opacity-50 transition-colors shadow"
            >
              {loading ? 'Submitting...' : 'Request Rental'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
