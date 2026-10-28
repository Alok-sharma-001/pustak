'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BookOpen, Upload, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function NewListingPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    edition: '',
    publisher: '',
    category: 'Engineering / JEE',
    subject: '',
    language: 'English',
    coverImage: '',
    listingType: 'EXCHANGE',
    condition: 'LIKE_NEW',
    description: '',
    askingPrice: '',
    rentalRateDaily: '15',
    rentalPeriodDaysMin: '14',
    rentalPeriodDaysMax: '90',
    depositAmount: '300',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload: any = {
      title: formData.title,
      author: formData.author,
      isbn: formData.isbn || undefined,
      edition: formData.edition || undefined,
      publisher: formData.publisher || undefined,
      category: formData.category,
      subject: formData.subject || undefined,
      language: formData.language,
      coverImage: formData.coverImage || undefined,
      listingType: formData.listingType,
      condition: formData.condition,
      description: formData.description,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode || undefined,
      images: formData.coverImage ? [formData.coverImage] : [],
    };

    if (formData.listingType === 'SALE') {
      payload.askingPrice = parseFloat(formData.askingPrice);
    } else if (formData.listingType === 'RENT') {
      payload.rentalRateDaily = parseFloat(formData.rentalRateDaily);
      payload.rentalPeriodDaysMin = parseInt(formData.rentalPeriodDaysMin, 10);
      payload.rentalPeriodDaysMax = parseInt(formData.rentalPeriodDaysMax, 10);
      payload.depositAmount = parseFloat(formData.depositAmount);
    }

    try {
      const res = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create listing');
      }

      router.push('/dashboard/listings');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    'Medical / NEET',
    'Engineering / JEE',
    'UPSC / Civil Services',
    'College Textbooks',
    'SSC / Banking Exams',
    'Literature & Fiction',
    'School / NCERT',
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Link
          href="/dashboard/listings"
          className="inline-flex items-center gap-1.5 text-xs text-charcoal-400 hover:text-forest mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to My Listings</span>
        </Link>
        <h1 className="text-2xl font-serif font-black text-charcoal">List a Book on BookLoop</h1>
        <p className="text-xs text-charcoal-400 mt-1">
          Share textbook copies with peer students across India. You can exchange, rent, or sell.
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-warmGray-border shadow-book space-y-6 text-xs">
        {/* Book Identification */}
        <div className="space-y-4">
          <h2 className="font-serif font-bold text-sm text-charcoal uppercase tracking-wider pb-2 border-b border-warmGray-border">
            1. Book Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-charcoal mb-1">Book Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Concepts of Physics Vol 1"
                required
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">Author *</label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                placeholder="e.g. Dr. H.C. Verma"
                required
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-charcoal mb-1">ISBN (Optional)</label>
              <input
                type="text"
                value={formData.isbn}
                onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
                placeholder="978-..."
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">Edition</label>
              <input
                type="text"
                value={formData.edition}
                onChange={(e) => setFormData({ ...formData, edition: e.target.value })}
                placeholder="e.g. 6th Edition"
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">Category / Exam Focus *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-charcoal mb-1">Cover Image URL (Optional)</label>
            <input
              type="url"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
            />
          </div>
        </div>

        {/* Transaction Type & Pricing */}
        <div className="space-y-4">
          <h2 className="font-serif font-bold text-sm text-charcoal uppercase tracking-wider pb-2 border-b border-warmGray-border">
            2. Listing Type & Terms
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-charcoal mb-1">How do you want to offer it? *</label>
              <select
                value={formData.listingType}
                onChange={(e) => setFormData({ ...formData, listingType: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              >
                <option value="EXCHANGE">🔄 Barter Exchange (Swap for Wanted Books)</option>
                <option value="RENT">⏱️ Textbook Rental (Daily rate + deposit)</option>
                <option value="SALE">🏷️ Direct Sale (Second-hand purchase)</option>
                <option value="FREE_LENDING">🤝 Free Student Lending</option>
                <option value="DONATION">🎁 Permanent Donation</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">Physical Book Condition *</label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              >
                <option value="NEW">Brand New</option>
                <option value="LIKE_NEW">Like New (Clean pages, no marks)</option>
                <option value="GOOD">Good (Minor pencil annotations, sound binding)</option>
                <option value="ACCEPTABLE">Acceptable (Readable with highlights)</option>
              </select>
            </div>
          </div>

          {/* Conditional Pricing Fields */}
          {formData.listingType === 'SALE' && (
            <div className="p-4 bg-ivory rounded-xl border border-warmGray-border">
              <label className="block font-semibold text-charcoal mb-1">Asking Price (₹) *</label>
              <input
                type="number"
                min="10"
                step="1"
                value={formData.askingPrice}
                onChange={(e) => setFormData({ ...formData, askingPrice: e.target.value })}
                placeholder="250"
                required
                className="w-full sm:w-1/2 px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
              <p className="text-[11px] text-charcoal-400 mt-1">
                A 5% (min ₹15) platform escrow protection fee is added upon buyer checkout.
              </p>
            </div>
          )}

          {formData.listingType === 'RENT' && (
            <div className="p-4 bg-ivory rounded-xl border border-warmGray-border grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-charcoal mb-1">Daily Rental Rate (₹) *</label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={formData.rentalRateDaily}
                  onChange={(e) => setFormData({ ...formData, rentalRateDaily: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Refundable Security Deposit (₹) *</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={formData.depositAmount}
                  onChange={(e) => setFormData({ ...formData, depositAmount: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Min Rental Days *</label>
                <input
                  type="number"
                  min="1"
                  value={formData.rentalPeriodDaysMin}
                  onChange={(e) => setFormData({ ...formData, rentalPeriodDaysMin: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-charcoal mb-1">Max Rental Days *</label>
                <input
                  type="number"
                  min="1"
                  value={formData.rentalPeriodDaysMax}
                  onChange={(e) => setFormData({ ...formData, rentalPeriodDaysMax: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block font-semibold text-charcoal mb-1">Description & Edition Notes *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe physical condition, notes, missing pages (if any), and barter preferences..."
              rows={4}
              required
              minLength={10}
              className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
            />
          </div>
        </div>

        {/* Physical Handover Location */}
        <div className="space-y-4">
          <h2 className="font-serif font-bold text-sm text-charcoal uppercase tracking-wider pb-2 border-b border-warmGray-border">
            3. Physical Handover Location
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-charcoal mb-1">City *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">State *</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                required
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">Pincode</label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-xl text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-warmGray-border flex items-center justify-end gap-3">
          <Link
            href="/dashboard/listings"
            className="px-4 py-2 border border-warmGray-border rounded-xl text-charcoal hover:bg-ivory transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 bg-forest text-white font-semibold rounded-xl hover:bg-forest-600 disabled:opacity-50 transition-colors shadow"
          >
            {loading ? 'Publishing...' : 'Publish Book Listing'}
          </button>
        </div>
      </form>
    </div>
  );
}
