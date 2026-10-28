'use client';

import React, { useState } from 'react';
import { Modal } from './Modal';
import { calculateOrderPricing } from '@/lib/services/orders';
import { CreditCard, CheckCircle2, AlertCircle, ShoppingBag } from 'lucide-react';

interface BuyCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: {
    id: string;
    askingPrice: number;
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

export function BuyCheckoutModal({
  isOpen,
  onClose,
  listing,
  onSuccess,
}: BuyCheckoutModalProps) {
  const [shippingAddress, setShippingAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);

  const breakdown = calculateOrderPricing(listing.askingPrice);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!shippingAddress.trim() || shippingAddress.length < 10) {
      setError('Please provide a complete delivery address (minimum 10 characters)');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1. Create order
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: listing.id,
          shippingAddress,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      const createdOrder = orderData.order;

      // 2. Initiate payment order
      const paymentRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: createdOrder.id,
        }),
      });

      const paymentData = await paymentRes.json();
      if (!paymentRes.ok) {
        throw new Error(paymentData.error || 'Payment gateway initialization failed');
      }

      // 3. For Sandbox / Development Simulator: simulate instant verification
      if (paymentData.isSimulator) {
        const verifyRes = await fetch('/api/payments/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentId: paymentData.paymentId,
            razorpayOrderId: paymentData.orderRef,
            razorpayPaymentId: `sim_pay_${Date.now()}`,
            razorpaySignature: 'simulated_sig_sandbox_verified',
          }),
        });

        const verifyData = await verifyRes.json();
        if (!verifyRes.ok) {
          throw new Error(verifyData.error || 'Payment verification failed');
        }
      }

      setOrderDetails(createdOrder);
      setOrderComplete(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 2000);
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
      title="Complete Book Purchase"
      description={`Secure checkout for "${listing.book.title}"`}
      maxWidth="md"
    >
      {orderComplete ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto animate-bounce" />
          <h4 className="text-xl font-serif font-bold text-charcoal">Order Placed & Paid!</h4>
          <p className="text-sm text-charcoal-400 max-w-sm mx-auto">
            Payment has been verified via sandbox gateway. {listing.user.name} will prepare the book for handover.
          </p>
          <div className="pt-3">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-forest text-white rounded-lg text-sm font-medium hover:bg-forest-600 transition-colors"
            >
              View Order in Dashboard
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleCheckout} className="space-y-5">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Pricing Summary */}
          <div className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-2 text-sm">
            <div className="flex justify-between text-charcoal-500">
              <span>Book Asking Price</span>
              <span className="font-semibold text-charcoal">₹{breakdown.itemPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-charcoal-500">
              <span>Platform Protection & Escrow Fee</span>
              <span className="font-semibold text-charcoal">₹{breakdown.platformFee.toFixed(2)}</span>
            </div>
            <div className="pt-2 border-t border-warmGray-border flex justify-between text-base font-bold text-forest">
              <span>Total Payable</span>
              <span>₹{breakdown.totalAmount.toFixed(2)}</span>
            </div>
          </div>

          {/* Delivery Details */}
          <div>
            <label className="block text-sm font-semibold text-charcoal mb-1">
              Delivery / Handover Address:
            </label>
            <textarea
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="Enter your hostel room / residential address, landmark, and contact phone number..."
              rows={3}
              required
              className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
            />
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2.5 text-xs text-blue-900">
            <CreditCard className="w-4 h-4 mt-0.5 text-blue-700 flex-shrink-0" />
            <div>
              <p className="font-semibold">Razorpay Sandbox Enabled</p>
              <p className="text-blue-700">
                In development mode, payment signatures and webhooks are processed safely without real financial charges.
              </p>
            </div>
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
              disabled={loading}
              className="px-5 py-2 bg-forest text-white rounded-lg text-sm font-medium hover:bg-forest-600 disabled:opacity-50 transition-colors shadow flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              {loading ? 'Processing...' : `Pay ₹${breakdown.totalAmount.toFixed(2)}`}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
