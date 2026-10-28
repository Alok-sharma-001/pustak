'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bell, Check, BookOpen, Clock, Repeat, ShoppingBag } from 'lucide-react';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchNotifs = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/notifications');
      const data = await res.json();
      if (data.notifications) {
        setNotifications(data.notifications);
        setUnreadCount(data.unreadCount || 0);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifs();
  }, []);

  const markAllRead = async () => {
    try {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markAllRead: true }),
      });
      if (res.ok) fetchNotifs();
    } catch (err) {
      console.error(err);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'BARTER_REQUEST':
      case 'BARTER_UPDATE':
        return <Repeat className="w-4 h-4 text-terracotta" />;
      case 'RENTAL_UPDATE':
      case 'RETURN_REMINDER':
        return <Clock className="w-4 h-4 text-forest" />;
      case 'ORDER_UPDATE':
        return <ShoppingBag className="w-4 h-4 text-blue-600" />;
      default:
        return <Bell className="w-4 h-4 text-charcoal-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-black text-charcoal">Notifications</h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Stay informed on exchange proposals, rental milestones, and order dispatches
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-warmGray-border rounded-xl text-xs font-semibold text-charcoal hover:bg-ivory transition-colors"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Mark All as Read</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-charcoal-400">Loading alerts...</div>
      ) : notifications.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-2xl border border-warmGray-border space-y-3">
          <Bell className="w-12 h-12 text-charcoal-300 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-charcoal">All Caught Up!</h3>
          <p className="text-xs text-charcoal-400">You have no new notifications.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 rounded-2xl border transition-all flex items-start gap-3 text-xs ${
                notif.read
                  ? 'bg-white border-warmGray-border text-charcoal-500'
                  : 'bg-ivory border-forest/30 shadow-sm text-charcoal font-medium'
              }`}
            >
              <div className="p-2 bg-white rounded-xl border border-warmGray-border shadow-sm flex-shrink-0">
                {getIcon(notif.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <h4 className="font-bold text-charcoal text-sm">{notif.title}</h4>
                  <span className="text-[10px] text-charcoal-400">
                    {new Date(notif.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-charcoal-500 leading-relaxed">{notif.message}</p>
                {notif.link && (
                  <Link
                    href={notif.link}
                    className="inline-block mt-2 font-semibold text-forest hover:underline"
                  >
                    View Details →
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
