'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, CheckCircle2, Truck, PackageCheck, AlertCircle } from 'lucide-react';

export default function OrdersDashboardPage() {
  const [ordersAsBuyer, setOrdersAsBuyer] = useState<any[]>([]);
  const [ordersAsSeller, setOrdersAsSeller] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.ordersAsBuyer) setOrdersAsBuyer(data.ordersAsBuyer);
      if (data.ordersAsSeller) setOrdersAsSeller(data.ordersAsSeller);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleAction = async (id: string, action: string, trackingNumber?: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, trackingNumber }),
      });
      if (res.ok) {
        await fetchOrders();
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
        <h1 className="text-2xl font-serif font-black text-charcoal">Order & Transaction History</h1>
        <p className="text-xs text-charcoal-400 mt-1">
          Review second-hand book purchases and book sales fulfilled through BookLoop
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-charcoal-400">Loading orders...</div>
      ) : (
        <div className="space-y-8">
          {/* Purchases */}
          <section className="space-y-4">
            <h2 className="text-sm font-serif font-bold text-charcoal uppercase tracking-wider">
              Books You Purchased ({ordersAsBuyer.length})
            </h2>

            {ordersAsBuyer.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-warmGray-border text-xs text-charcoal-400">
                You haven&apos;t purchased any books yet.
              </div>
            ) : (
              <div className="space-y-4">
                {ordersAsBuyer.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-charcoal">
                        Seller: <strong className="text-forest">{order.seller.name}</strong> ({order.seller.city})
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] bg-blue-50 text-blue-700 border border-blue-200">
                        {order.status}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-ivory rounded-xl border border-warmGray-border gap-2">
                      <div>
                        <p className="font-serif font-bold text-charcoal text-sm">{order.listing.book.title}</p>
                        <p className="text-xs text-charcoal-400">by {order.listing.book.author}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-forest">₹{order.totalAmount.toFixed(2)}</span>
                        <span className="block text-[10px] text-charcoal-400">
                          (Includes ₹{order.platformFee} protection fee)
                        </span>
                      </div>
                    </div>

                    {order.shippingAddress && (
                      <p className="text-[11px] text-charcoal-500 bg-warmGray/20 p-2.5 rounded-lg">
                        <strong>Delivery Address:</strong> {order.shippingAddress}
                      </p>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-warmGray-border">
                      {order.status === 'SHIPPED_OR_HANDED_OVER' && (
                        <button
                          onClick={() => handleAction(order.id, 'COMPLETE')}
                          disabled={actionLoading === order.id}
                          className="px-4 py-1.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                        >
                          Confirm Receipt & Complete Order
                        </button>
                      )}

                      {order.status === 'COMPLETED' && (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Delivered & Completed</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Sales */}
          <section className="space-y-4">
            <h2 className="text-sm font-serif font-bold text-charcoal uppercase tracking-wider">
              Books You Sold ({ordersAsSeller.length})
            </h2>

            {ordersAsSeller.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-warmGray-border text-xs text-charcoal-400">
                You haven&apos;t sold any books yet.
              </div>
            ) : (
              <div className="space-y-4">
                {ordersAsSeller.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-charcoal">
                        Buyer: <strong className="text-forest">{order.buyer.name}</strong> ({order.buyer.city})
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] bg-blue-50 text-blue-700 border border-blue-200">
                        {order.status}
                      </span>
                    </div>

                    <div className="p-3 bg-ivory rounded-xl border border-warmGray-border">
                      <p className="font-serif font-bold text-charcoal text-sm">{order.listing.book.title}</p>
                      <p className="text-xs text-charcoal-400">
                        Amount to Receive: <strong>₹{order.itemPrice.toFixed(2)}</strong>
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-warmGray-border">
                      {order.status === 'PAID' && (
                        <button
                          onClick={() => handleAction(order.id, 'CONFIRM')}
                          disabled={actionLoading === order.id}
                          className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600"
                        >
                          Confirm Order & Prepare Package
                        </button>
                      )}

                      {order.status === 'CONFIRMED' && (
                        <button
                          onClick={() => handleAction(order.id, 'SHIP_OR_HANDOVER', 'SPEEDPOST_IN_TRANSIT')}
                          disabled={actionLoading === order.id}
                          className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600"
                        >
                          Mark Dispatched / Handed Over
                        </button>
                      )}

                      {order.status === 'COMPLETED' && (
                        <span className="text-emerald-700 font-bold">Payout Eligible</span>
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
