'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Bookmark,
  PlusCircle,
  Repeat,
  Calendar,
  ShoppingBag,
  MessageSquare,
  Bell,
  UserCheck,
  ShieldAlert,
} from 'lucide-react';
import clsx from 'clsx';

interface DashboardNavProps {
  isAdmin?: boolean;
}

export function DashboardNav({ isAdmin }: DashboardNavProps) {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/barter', label: 'Barter & Matches', icon: Repeat },
    { href: '/dashboard/rentals', label: 'My Rentals', icon: Calendar },
    { href: '/dashboard/orders', label: 'Orders & Purchases', icon: ShoppingBag },
    { href: '/dashboard/listings', label: 'My Listings', icon: PlusCircle },
    { href: '/dashboard/library', label: 'My Library', icon: BookOpen },
    { href: '/dashboard/wanted', label: 'Wanted Books', icon: Bookmark },
    { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
    { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
    { href: '/dashboard/profile', label: 'Profile & Settings', icon: UserCheck },
  ];

  if (isAdmin) {
    links.push({
      href: '/admin',
      label: 'Admin Moderation',
      icon: ShieldAlert,
    });
  }

  return (
    <aside className="w-full md:w-64 bg-white border border-warmGray-border rounded-xl p-3 shadow-book h-fit">
      <div className="px-3 py-2 text-xs font-serif font-bold uppercase tracking-wider text-charcoal-400 border-b border-warmGray-border mb-2">
        Member Dashboard
      </div>
      <nav className="space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors',
                isActive
                  ? 'bg-forest text-white font-semibold shadow-sm'
                  : 'text-charcoal-600 hover:text-charcoal hover:bg-ivory'
              )}
            >
              <Icon className={clsx('w-4 h-4', isActive ? 'text-white' : 'text-charcoal-400')} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
