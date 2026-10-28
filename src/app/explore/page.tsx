'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { BookCard } from '@/components/BookCard';
import { Search, Filter, SlidersHorizontal, BookOpen, X, RefreshCw } from 'lucide-react';

function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [q, setQ] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [type, setType] = useState(searchParams.get('type') || '');
  const [condition, setCondition] = useState(searchParams.get('condition') || '');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'recent');
  const [page, setPage] = useState(parseInt(searchParams.get('page') || '1', 10));

  const [listings, setListings] = useState<any[]>([]);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1, page: 1 });
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (category) params.set('category', category);
      if (type) params.set('type', type);
      if (condition) params.set('condition', condition);
      if (city) params.set('city', city);
      if (sort) params.set('sort', sort);
      params.set('page', page.toString());
      params.set('limit', '12');

      const res = await fetch(`/api/books?${params.toString()}`);
      const data = await res.json();
      if (data.listings) {
        setListings(data.listings);
        setPagination(data.pagination);
      }
    } catch (err) {
      console.error('Fetch books error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [category, type, condition, city, sort, page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchBooks();
  };

  const clearFilters = () => {
    setQ('');
    setCategory('');
    setType('');
    setCondition('');
    setCity('');
    setSort('recent');
    setPage(1);
  };

  const categories = [
    'Medical / NEET',
    'Engineering / JEE',
    'UPSC / Civil Services',
    'College Textbooks',
    'Literature & Fiction',
    'School / NCERT',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-black text-charcoal">
            Explore Books & Study Materials
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-400 mt-1">
            Discover {pagination.total} listings available for barter exchange, semester rental, or purchase.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 max-w-md w-full">
          <div className="relative flex-1">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Title, author, or ISBN..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-warmGray-border rounded-xl text-sm focus:ring-2 focus:ring-forest focus:outline-none"
            />
            <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-2.5 pointer-events-none" />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-forest text-white rounded-xl text-sm font-semibold hover:bg-forest-600 transition-colors shadow-sm"
          >
            Search
          </button>
        </form>
      </div>

      {/* Filter Tabs / Quick Chips */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-3 border-b border-warmGray-border">
        {/* Listing Type Chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => {
              setType('');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              type === ''
                ? 'bg-forest text-white border-forest'
                : 'bg-white text-charcoal-500 border-warmGray-border hover:bg-ivory'
            }`}
          >
            All Types
          </button>
          <button
            onClick={() => {
              setType('EXCHANGE');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              type === 'EXCHANGE'
                ? 'bg-terracotta text-white border-terracotta'
                : 'bg-white text-charcoal-500 border-warmGray-border hover:bg-ivory'
            }`}
          >
            🔄 Barter Swap
          </button>
          <button
            onClick={() => {
              setType('RENT');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              type === 'RENT'
                ? 'bg-forest text-white border-forest'
                : 'bg-white text-charcoal-500 border-warmGray-border hover:bg-ivory'
            }`}
          >
            ⏱️ For Rent
          </button>
          <button
            onClick={() => {
              setType('SALE');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              type === 'SALE'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-charcoal-500 border-warmGray-border hover:bg-ivory'
            }`}
          >
            🏷️ For Sale
          </button>
          <button
            onClick={() => {
              setType('DONATION');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              type === 'DONATION'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-charcoal-500 border-warmGray-border hover:bg-ivory'
            }`}
          >
            🎁 Free / Donation
          </button>
        </div>

        {/* Sort & Filter Toggle */}
        <div className="flex items-center gap-3 text-xs">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-1.5 bg-white border border-warmGray-border rounded-lg text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
          >
            <option value="recent">Recently Listed</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>

          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-warmGray-border rounded-lg text-charcoal hover:bg-ivory"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Expanded Filters Drawer */}
      {filtersOpen && (
        <div className="p-4 bg-white rounded-xl border border-warmGray-border shadow-book grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs animate-fadeIn">
          <div>
            <label className="block font-semibold text-charcoal mb-1">Exam / Category:</label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-white border border-warmGray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-charcoal mb-1">Book Condition:</label>
            <select
              value={condition}
              onChange={(e) => {
                setCondition(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-white border border-warmGray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
            >
              <option value="">Any Condition</option>
              <option value="NEW">Brand New</option>
              <option value="LIKE_NEW">Like New (Unmarked)</option>
              <option value="GOOD">Good (Minor wear)</option>
              <option value="ACCEPTABLE">Acceptable (Readable)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-charcoal mb-1">City / Campus:</label>
            <input
              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setPage(1);
              }}
              placeholder="e.g. Delhi, Mumbai, Bengaluru"
              className="w-full px-2.5 py-1.5 bg-white border border-warmGray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-forest"
            />
          </div>

          <div className="sm:col-span-3 flex justify-end gap-2 pt-2 border-t border-warmGray-border">
            <button
              onClick={clearFilters}
              className="px-3 py-1 text-charcoal-500 hover:text-charcoal flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          </div>
        </div>
      )}

      {/* Book Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-warmGray-border p-4 h-72 animate-pulse space-y-4"
            >
              <div className="bg-warmGray/60 rounded-lg h-40 w-full" />
              <div className="bg-warmGray/60 rounded h-4 w-3/4" />
              <div className="bg-warmGray/60 rounded h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : listings.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-2xl border border-warmGray-border space-y-3">
          <BookOpen className="w-14 h-14 text-charcoal-300 mx-auto" />
          <h3 className="font-serif font-bold text-xl text-charcoal">No Books Match Your Criteria</h3>
          <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
            Try adjusting your search terms, removing filters, or adding this title to your Wanted Books list so you get notified when someone lists it.
          </p>
          <div className="pt-2">
            <button
              onClick={clearFilters}
              className="px-4 py-2 bg-forest text-white rounded-lg text-xs font-semibold hover:bg-forest-600 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {listings.map((listing) => (
              <BookCard key={listing.id} listing={listing} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="px-3.5 py-1.5 bg-white border border-warmGray-border rounded-lg text-xs font-semibold text-charcoal hover:bg-ivory disabled:opacity-40 transition-colors"
              >
                Previous
              </button>
              <span className="text-xs text-charcoal-500 font-medium px-2">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3.5 py-1.5 bg-white border border-warmGray-border rounded-lg text-xs font-semibold text-charcoal hover:bg-ivory disabled:opacity-40 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-charcoal-400">Loading marketplace...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
