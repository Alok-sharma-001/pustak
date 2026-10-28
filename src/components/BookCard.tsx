import React from 'react';
import Link from 'next/link';
import { ListingTypeBadge, ConditionBadge } from './Badge';
import { MapPin, User, BookOpen } from 'lucide-react';

interface BookCardProps {
  listing: {
    id: string;
    listingType: string;
    condition: string;
    askingPrice?: number | null;
    rentalRateDaily?: number | null;
    depositAmount?: number | null;
    city: string;
    images?: string[];
    book: {
      title: string;
      author: string;
      category: string;
      coverImage?: string | null;
      edition?: string | null;
    };
    user?: {
      name: string;
      college?: string | null;
    };
  };
}

export function BookCard({ listing }: BookCardProps) {
  const coverImage = listing.images?.[0] || listing.book.coverImage;

  return (
    <article className="group bg-white rounded-xl border border-warmGray-border overflow-hidden hover:shadow-book-lg transition-all duration-200 flex flex-col h-full focus-within:ring-2 focus-within:ring-forest">
      <Link href={`/books/${listing.id}`} className="block relative aspect-[4/3] bg-warmGray/30 overflow-hidden">
        {coverImage ? (
          <img
            src={coverImage}
            alt={listing.book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-charcoal-300 p-4 text-center">
            <BookOpen className="w-12 h-12 mb-2 text-forest/40" />
            <span className="text-xs font-serif font-medium">{listing.book.title}</span>
          </div>
        )}
        <div className="absolute top-2.5 left-2.5">
          <ListingTypeBadge type={listing.listingType} />
        </div>
      </Link>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-charcoal-400 mb-1.5">
            <span className="font-medium text-forest uppercase tracking-wider text-[11px] truncate max-w-[160px]">
              {listing.book.category}
            </span>
            <ConditionBadge condition={listing.condition} />
          </div>

          <h3 className="font-serif font-bold text-charcoal text-base line-clamp-1 group-hover:text-forest transition-colors">
            <Link href={`/books/${listing.id}`} className="focus:outline-none">
              {listing.book.title}
            </Link>
          </h3>
          <p className="text-xs text-charcoal-400 mt-0.5 line-clamp-1">by {listing.book.author}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-warmGray-border flex items-center justify-between text-xs text-charcoal-500">
          <div>
            {listing.listingType === 'SALE' && listing.askingPrice && (
              <span className="text-base font-bold text-forest">₹{listing.askingPrice}</span>
            )}
            {listing.listingType === 'RENT' && listing.rentalRateDaily && (
              <span className="text-sm font-bold text-forest">
                ₹{listing.rentalRateDaily}<span className="text-xs font-normal text-charcoal-400">/day</span>
              </span>
            )}
            {listing.listingType === 'EXCHANGE' && (
              <span className="text-xs font-medium text-terracotta-700 bg-terracotta-50 px-2 py-0.5 rounded">
                Swap Eligible
              </span>
            )}
            {(listing.listingType === 'FREE_LENDING' || listing.listingType === 'DONATION') && (
              <span className="text-xs font-semibold text-emerald-700">Free to borrow</span>
            )}
          </div>

          <div className="flex items-center gap-1 text-charcoal-400">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate max-w-[90px]">{listing.city}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
