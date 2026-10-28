import React from 'react';
import clsx from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'forest' | 'terracotta' | 'success' | 'warning' | 'muted' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  const variantClasses = {
    default: 'bg-warmGray/60 text-charcoal border-warmGray-border',
    forest: 'bg-forest-50 text-forest-700 border-forest-200',
    terracotta: 'bg-terracotta-50 text-terracotta-700 border-terracotta-200',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    muted: 'bg-gray-100 text-gray-600 border-gray-200',
    outline: 'bg-transparent text-charcoal border-warmGray-border',
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full border tracking-wide transition-colors',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}

export function ListingTypeBadge({ type }: { type: string }) {
  switch (type) {
    case 'EXCHANGE':
      return <Badge variant="terracotta">🔄 Barter Exchange</Badge>;
    case 'RENT':
      return <Badge variant="forest">⏱️ Available for Rent</Badge>;
    case 'SALE':
      return <Badge variant="default">🏷️ For Sale</Badge>;
    case 'FREE_LENDING':
      return <Badge variant="success">🤝 Free Lending</Badge>;
    case 'DONATION':
      return <Badge variant="success">🎁 Donation</Badge>;
    default:
      return <Badge variant="muted">{type}</Badge>;
  }
}

export function ConditionBadge({ condition }: { condition: string }) {
  const labels: Record<string, string> = {
    NEW: 'Brand New',
    LIKE_NEW: 'Like New (Unmarked)',
    GOOD: 'Good (Minor wear)',
    ACCEPTABLE: 'Acceptable (Readable)',
  };

  return (
    <span className="text-xs text-charcoal-400 bg-warmGray/40 px-2 py-0.5 rounded border border-warmGray-border font-medium">
      {labels[condition] || condition}
    </span>
  );
}
